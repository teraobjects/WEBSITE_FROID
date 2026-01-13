/**
 * CMS Integration Module
 * 
 * This module provides a unified interface for integrating with various
 * headless CMS providers. Currently supports:
 * - Contentful
 * - Strapi
 * - Sanity
 * - Prismic
 * - WordPress REST API
 */

class CMSIntegration {
    constructor(config) {
        this.config = config;
        this.cache = new Map();
        this.provider = null;
    }

    /**
     * Initialize CMS connection
     */
    async init() {
        if (!this.config.cms.enabled) {
            console.log('CMS integration is disabled. Using local JSON data.');
            return false;
        }

        const providerName = this.config.cms.provider;
        
        switch (providerName) {
            case 'contentful':
                this.provider = new ContentfulProvider(this.config.providers.contentful);
                break;
            case 'strapi':
                this.provider = new StrapiProvider(this.config.providers.strapi);
                break;
            case 'sanity':
                this.provider = new SanityProvider(this.config.providers.sanity);
                break;
            case 'prismic':
                this.provider = new PrismicProvider(this.config.providers.prismic);
                break;
            case 'wordpress':
                this.provider = new WordPressProvider(this.config.providers.wordpress);
                break;
            default:
                console.error(`Unknown CMS provider: ${providerName}`);
                return false;
        }

        return true;
    }

    /**
     * Fetch products from CMS
     */
    async fetchProducts() {
        const cacheKey = 'products';
        
        // Check cache
        if (this.config.cms.cache.enabled && this.cache.has(cacheKey)) {
            const cached = this.cache.get(cacheKey);
            if (Date.now() - cached.timestamp < this.config.cms.cache.duration * 1000) {
                return cached.data;
            }
        }

        if (!this.provider) {
            throw new Error('CMS provider not initialized');
        }

        try {
            const products = await this.provider.fetchProducts();
            
            // Cache the results
            if (this.config.cms.cache.enabled) {
                this.cache.set(cacheKey, {
                    data: products,
                    timestamp: Date.now()
                });
            }

            return products;
        } catch (error) {
            console.error('Error fetching products from CMS:', error);
            throw error;
        }
    }

    /**
     * Fetch single product by ID
     */
    async fetchProduct(id) {
        if (!this.provider) {
            throw new Error('CMS provider not initialized');
        }

        return await this.provider.fetchProduct(id);
    }

    /**
     * Submit contact form to CMS
     */
    async submitContactForm(formData) {
        if (!this.provider) {
            throw new Error('CMS provider not initialized');
        }

        return await this.provider.submitForm(formData);
    }
}

/**
 * Contentful Provider
 */
class ContentfulProvider {
    constructor(config) {
        this.spaceId = config.spaceId;
        this.accessToken = config.accessToken;
        this.environment = config.environment || 'master';
        this.baseUrl = `https://cdn.contentful.com/spaces/${this.spaceId}/environments/${this.environment}`;
    }

    async fetchProducts() {
        const response = await fetch(
            `${this.baseUrl}/entries?content_type=product&access_token=${this.accessToken}`
        );
        const data = await response.json();
        
        return data.items.map(item => ({
            id: item.sys.id,
            name: item.fields.name,
            category: item.fields.category,
            description: item.fields.description,
            price: item.fields.price,
            image: item.fields.image?.fields?.file?.url || '',
            badge: item.fields.badge || null,
            features: item.fields.features || [],
            tags: item.fields.tags || []
        }));
    }

    async fetchProduct(id) {
        const response = await fetch(
            `${this.baseUrl}/entries/${id}?access_token=${this.accessToken}`
        );
        const data = await response.json();
        return this.transformProduct(data);
    }

    transformProduct(item) {
        return {
            id: item.sys.id,
            name: item.fields.name,
            category: item.fields.category,
            description: item.fields.description,
            price: item.fields.price,
            image: item.fields.image?.fields?.file?.url || '',
            badge: item.fields.badge || null,
            features: item.fields.features || [],
            tags: item.fields.tags || []
        };
    }

    async submitForm(formData) {
        // Implement form submission to Contentful
        console.log('Submitting form to Contentful:', formData);
        return { success: true };
    }
}

/**
 * Strapi Provider
 */
class StrapiProvider {
    constructor(config) {
        this.url = config.url;
        this.apiKey = config.apiKey;
    }

    async fetchProducts() {
        const response = await fetch(
            `${this.url}/api/products?populate=*`,
            {
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`
                }
            }
        );
        const data = await response.json();
        
        return data.data.map(item => ({
            id: item.id,
            name: item.attributes.name,
            category: item.attributes.category,
            description: item.attributes.description,
            price: item.attributes.price,
            image: item.attributes.image?.data?.attributes?.url || '',
            badge: item.attributes.badge || null,
            features: item.attributes.features || [],
            tags: item.attributes.tags || []
        }));
    }

    async fetchProduct(id) {
        const response = await fetch(
            `${this.url}/api/products/${id}?populate=*`,
            {
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`
                }
            }
        );
        const data = await response.json();
        return this.transformProduct(data.data);
    }

    transformProduct(item) {
        return {
            id: item.id,
            name: item.attributes.name,
            category: item.attributes.category,
            description: item.attributes.description,
            price: item.attributes.price,
            image: item.attributes.image?.data?.attributes?.url || '',
            badge: item.attributes.badge || null,
            features: item.attributes.features || [],
            tags: item.attributes.tags || []
        };
    }

    async submitForm(formData) {
        const response = await fetch(
            `${this.url}/api/contacts`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.apiKey}`
                },
                body: JSON.stringify({ data: formData })
            }
        );
        return await response.json();
    }
}

/**
 * Sanity Provider
 */
class SanityProvider {
    constructor(config) {
        this.projectId = config.projectId;
        this.dataset = config.dataset;
        this.apiVersion = config.apiVersion || '2024-01-01';
        this.url = `https://${this.projectId}.api.sanity.io/v${this.apiVersion}/data/query/${this.dataset}`;
    }

    async fetchProducts() {
        const query = `*[_type == "product"]`;
        const response = await fetch(
            `${this.url}?query=${encodeURIComponent(query)}`
        );
        const data = await response.json();
        
        return data.result.map(item => ({
            id: item._id,
            name: item.name,
            category: item.category,
            description: item.description,
            price: item.price,
            image: item.image?.asset?.url || '',
            badge: item.badge || null,
            features: item.features || [],
            tags: item.tags || []
        }));
    }

    async fetchProduct(id) {
        const query = `*[_type == "product" && _id == "${id}"][0]`;
        const response = await fetch(
            `${this.url}?query=${encodeURIComponent(query)}`
        );
        const data = await response.json();
        return this.transformProduct(data.result);
    }

    transformProduct(item) {
        return {
            id: item._id,
            name: item.name,
            category: item.category,
            description: item.description,
            price: item.price,
            image: item.image?.asset?.url || '',
            badge: item.badge || null,
            features: item.features || [],
            tags: item.tags || []
        };
    }

    async submitForm(formData) {
        // Implement form submission to Sanity
        console.log('Submitting form to Sanity:', formData);
        return { success: true };
    }
}

/**
 * Prismic Provider
 */
class PrismicProvider {
    constructor(config) {
        this.repository = config.repository;
        this.accessToken = config.accessToken;
        this.url = `https://${this.repository}.prismic.io/api/v2`;
    }

    async fetchProducts() {
        const response = await fetch(
            `${this.url}/documents/search?ref=${await this.getMasterRef()}&q=[[at(document.type, "product")]]`,
            {
                headers: {
                    'Authorization': `Token ${this.accessToken}`
                }
            }
        );
        const data = await response.json();
        
        return data.results.map(item => ({
            id: item.id,
            name: item.data.name?.[0]?.text || '',
            category: item.data.category?.[0]?.text || '',
            description: item.data.description?.[0]?.text || '',
            price: item.data.price || 0,
            image: item.data.image?.url || '',
            badge: item.data.badge?.[0]?.text || null,
            features: item.data.features?.map(f => f.text) || [],
            tags: item.data.tags || []
        }));
    }

    async getMasterRef() {
        const response = await fetch(this.url);
        const data = await response.json();
        return data.refs.find(ref => ref.isMasterRef).ref;
    }

    async fetchProduct(id) {
        const response = await fetch(
            `${this.url}/documents/search?ref=${await this.getMasterRef()}&q=[[at(document.id, "${id}")]]`,
            {
                headers: {
                    'Authorization': `Token ${this.accessToken}`
                }
            }
        );
        const data = await response.json();
        return this.transformProduct(data.results[0]);
    }

    transformProduct(item) {
        return {
            id: item.id,
            name: item.data.name?.[0]?.text || '',
            category: item.data.category?.[0]?.text || '',
            description: item.data.description?.[0]?.text || '',
            price: item.data.price || 0,
            image: item.data.image?.url || '',
            badge: item.data.badge?.[0]?.text || null,
            features: item.data.features?.map(f => f.text) || [],
            tags: item.data.tags || []
        };
    }

    async submitForm(formData) {
        // Implement form submission to Prismic
        console.log('Submitting form to Prismic:', formData);
        return { success: true };
    }
}

/**
 * WordPress REST API Provider
 */
class WordPressProvider {
    constructor(config) {
        this.url = config.url;
        this.username = config.username;
        this.password = config.password;
    }

    async fetchProducts() {
        const response = await fetch(`${this.url}/wp-json/wp/v2/products?_embed`);
        const data = await response.json();
        
        return data.map(item => ({
            id: item.id,
            name: item.title.rendered,
            category: item.product_category || 'Standard',
            description: item.content.rendered,
            price: item.acf?.price || 0,
            image: item._embedded?.['wp:featuredmedia']?.[0]?.source_url || '',
            badge: item.acf?.badge || null,
            features: item.acf?.features || [],
            tags: item.tags || []
        }));
    }

    async fetchProduct(id) {
        const response = await fetch(`${this.url}/wp-json/wp/v2/products/${id}?_embed`);
        const data = await response.json();
        return this.transformProduct(data);
    }

    transformProduct(item) {
        return {
            id: item.id,
            name: item.title.rendered,
            category: item.product_category || 'Standard',
            description: item.content.rendered,
            price: item.acf?.price || 0,
            image: item._embedded?.['wp:featuredmedia']?.[0]?.source_url || '',
            badge: item.acf?.badge || null,
            features: item.acf?.features || [],
            tags: item.tags || []
        };
    }

    async submitForm(formData) {
        const response = await fetch(`${this.url}/wp-json/contact-form-7/v1/contact-forms/1/feedback`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        return await response.json();
    }
}

// Export for use in main script
if (typeof window !== 'undefined') {
    window.CMSIntegration = CMSIntegration;
}
