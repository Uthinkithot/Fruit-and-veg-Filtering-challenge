class FruitVegFilter {
    constructor() {
        this.products = [...PRODUCTS_DATA];
        this.filteredProducts = [...this.products];
        this.init();
    }

    init() {
        this.cacheElements();
        const step = Number(this.priceFilter.step);
        const highestPrice = Math.max(Number(this.priceFilter.max), ...this.products.map(product => product.price));
        this.priceFilter.max = String(Math.ceil(highestPrice / step) * step);
        this.priceFilter.value = this.priceFilter.max;
        this.priceValue.textContent = this.priceFilter.value;
        this.attachEventListeners();
        this.applyFilters();
    }

    cacheElements() {
        this.searchInput = document.getElementById('searchInput');
        this.typeFilter = document.getElementById('typeFilter');
        this.colorFilter = document.getElementById('colorFilter');
        this.priceFilter = document.getElementById('priceFilter');
        this.priceValue = document.getElementById('priceValue');
        this.clearBtn = document.getElementById('clearBtn');
        this.productsGrid = document.getElementById('productsGrid');
        this.resultCount = document.getElementById('resultCount');
        this.noResults = document.getElementById('noResults');
    }

    attachEventListeners() {
        this.searchInput.addEventListener('input', (e) => this.handleSearch(e));
        this.typeFilter.addEventListener('change', () => this.applyFilters());
        this.colorFilter.addEventListener('change', () => this.applyFilters());
        this.priceFilter.addEventListener('input', (e) => this.handlePriceChange(e));
        this.clearBtn.addEventListener('click', () => this.clearFilters());
    }

    handleSearch(e) {
        const searchTerm = e.target.value.toLowerCase().trim();
        this.applyFilters(searchTerm);
    }

    handlePriceChange(e) {
        this.priceValue.textContent = e.target.value;
        this.applyFilters();
    }

    applyFilters(searchTerm = this.searchInput.value.toLowerCase().trim()) {
        const typeValue = this.typeFilter.value;
        const colorValue = this.colorFilter.value;
        const priceValue = parseFloat(this.priceFilter.value);

        this.filteredProducts = this.products.filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(searchTerm);
            const matchesType = !typeValue || product.type === typeValue;
            const matchesColor = !colorValue || product.color === colorValue;
            const matchesPrice = product.price <= priceValue;

            return matchesSearch && matchesType && matchesColor && matchesPrice;
        });

        this.render();
    }

    clearFilters() {
        this.searchInput.value = '';
        this.typeFilter.value = '';
        this.colorFilter.value = '';
        this.priceFilter.value = this.priceFilter.max;
        this.priceValue.textContent = this.priceFilter.value;
        this.applyFilters();
    }

    getColorStyle(color) {
        const colorMap = {
            'Red': '#e74c3c',
            'Green': '#2ecc71',
            'Yellow': '#f39c12',
            'Orange': '#e67e22',
            'Purple': '#9b59b6',
            'White': '#ecf0f1',
            'Brown': '#795548'
        };
        return Object.prototype.hasOwnProperty.call(colorMap, color) ? colorMap[color] : '#bdc3c7';
    }

    escapeHtml(value) {
        return String(value).replace(/[&<>"']/g, character => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[character]);
    }

    createProductCard(product) {
        return `
            <div class="product-card">
                <span class="product-emoji" aria-hidden="true">${this.escapeHtml(product.emoji)}</span>
                <h3 class="product-name">${this.escapeHtml(product.name)}</h3>
                <span class="product-type ${this.escapeHtml(product.type.toLowerCase())}">
                    ${this.escapeHtml(product.type)}
                </span>
                <div class="product-details">
                    <div class="product-detail-item">
                        <span class="detail-label">Color:</span>
                        ${this.escapeHtml(product.color)}
                        <span 
                            class="color-badge" 
                            style="background-color: ${this.getColorStyle(product.color)}"
                        ></span>
                    </div>
                    <div class="product-detail-item">
                        <span class="detail-label">Calories:</span> ${this.escapeHtml(product.calories)} kcal
                    </div>
                    <div class="product-detail-item">
                        <span class="detail-label">Vitamin C:</span> ${this.escapeHtml(product.vitaminC)}mg
                    </div>
                </div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
            </div>
        `;
    }

    render() {
        this.resultCount.textContent = this.filteredProducts.length;

        if (this.filteredProducts.length === 0) {
            this.productsGrid.innerHTML = '';
            this.noResults.style.display = 'block';
        } else {
            this.noResults.style.display = 'none';
            this.productsGrid.innerHTML = this.filteredProducts
                .map(product => this.createProductCard(product))
                .join('');
        }
    }
}

// Initialize the app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new FruitVegFilter();
});