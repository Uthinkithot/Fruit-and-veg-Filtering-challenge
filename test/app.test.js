const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const dataSource = fs.readFileSync(path.join(root, 'data.js'), 'utf8');
const appSource = fs.readFileSync(path.join(root, 'app.js'), 'utf8');

function startApp(extraProduct) {
    const elements = {};
    for (const id of ['searchInput', 'typeFilter', 'colorFilter', 'priceFilter', 'priceValue',
        'clearBtn', 'productsGrid', 'resultCount', 'noResults']) {
        elements[id] = {
            value: '',
            textContent: '',
            innerHTML: '',
            style: {},
            listeners: {},
            addEventListener(event, callback) {
                this.listeners[event] = callback;
            },
            dispatch(event) {
                this.listeners[event]({ target: this });
            }
        };
    }
    Object.assign(elements.priceFilter, { value: '5', max: '5', step: '0.5' });
    const document = {
        getElementById: id => elements[id],
        addEventListener(event, callback) {
            if (event === 'DOMContentLoaded') callback();
        }
    };
    const context = vm.createContext({ document, extraProduct });
    vm.runInContext(dataSource, context);
    if (extraProduct) vm.runInContext('PRODUCTS_DATA.push(extraProduct)', context);
    vm.runInContext(appSource, context);
    return elements;
}

test('initial results and category filters include correctly classified kiwi', () => {
    const elements = startApp();
    assert.equal(elements.resultCount.textContent, 35);
    elements.typeFilter.value = 'Fruit';
    elements.typeFilter.dispatch('change');
    assert.match(elements.productsGrid.innerHTML, /Kiwi/);
    elements.typeFilter.value = 'Vegetable';
    elements.typeFilter.dispatch('change');
    assert.doesNotMatch(elements.productsGrid.innerHTML, /Kiwi/);
});

test('search, type, color and inclusive price filters combine and clear', () => {
    const elements = startApp();
    elements.searchInput.value = '  APP  ';
    elements.searchInput.dispatch('input');
    elements.typeFilter.value = 'Fruit';
    elements.typeFilter.dispatch('change');
    elements.colorFilter.value = 'Red';
    elements.colorFilter.dispatch('change');
    elements.priceFilter.value = '1';
    elements.priceFilter.dispatch('input');
    assert.equal(elements.priceValue.textContent, '1');
    assert.equal(elements.resultCount.textContent, 1);
    assert.match(elements.productsGrid.innerHTML, /Apple/);
    elements.priceFilter.value = '0.5';
    elements.priceFilter.dispatch('input');
    assert.equal(elements.resultCount.textContent, 0);
    assert.equal(elements.noResults.style.display, 'block');
    assert.equal(elements.productsGrid.innerHTML, '');
    elements.clearBtn.dispatch('click');
    assert.equal(elements.resultCount.textContent, 35);
    assert.equal(elements.noResults.style.display, 'none');
    assert.equal(elements.searchInput.value, '');
    assert.equal(elements.priceFilter.value, '5');
});

test('price maximum includes more expensive products initially and after clearing', () => {
    const elements = startApp({
        name: 'Expensive', type: 'Fruit', color: 'Red', emoji: '🍎',
        price: 5.21, calories: 1, vitaminC: 1
    });
    assert.equal(elements.priceFilter.max, '5.5');
    assert.equal(elements.priceFilter.value, '5.5');
    assert.equal(elements.resultCount.textContent, 36);
    elements.searchInput.value = 'expensive';
    elements.searchInput.dispatch('input');
    assert.equal(elements.resultCount.textContent, 1);
    elements.clearBtn.dispatch('click');
    assert.equal(elements.priceFilter.value, '5.5');
    assert.equal(elements.resultCount.textContent, 36);
});

test('product data is escaped and unknown colors cannot inject styles', () => {
    const elements = startApp({
        name: '<img src=x onerror=alert(1)>', type: 'Fruit" onclick="alert(1)',
        color: 'constructor', emoji: '<svg>', price: 1, calories: '<b>', vitaminC: '&'
    });
    const html = elements.productsGrid.innerHTML;
    assert.doesNotMatch(html, /<img|<svg>|onclick="/);
    assert.match(html, /&lt;img src=x onerror=alert\(1\)&gt;/);
    assert.match(html, /&lt;svg&gt;/);
    assert.match(html, /&lt;b&gt;/);
    assert.match(html, /background-color: #bdc3c7/);
});
