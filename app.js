const APPLE_PRODUCTS = [
    {
        id: 'iphone17promax',
        category: 'iphone',
        tag: 'Latest • Pro',
        name: 'iPhone 17 Pro Max',
        img: 'images/iphone-17-pro-max.png',
        desc: '6.9-inch Super Retina XDR • A19 Pro chip • Cosmic Orange',
        statusText: 'Subject to regional availability & eligibility',
        colors: [
            { name: 'Cosmic Orange', hex: '#d96b30' },
            { name: 'Deep Blue', hex: '#2e3b52' },
            { name: 'Silver', hex: '#e3e4e6' }
        ],
        storages: ['256 GB', '512 GB', '1 TB', '2 TB'],
        defaultStorage: '512 GB'
    },
    {
        id: 'iphone17pro',
        category: 'iphone',
        tag: 'Latest • Pro',
        name: 'iPhone 17 Pro',
        img: 'images/iphone-17-pro.png',
        desc: '6.3-inch Super Retina XDR • A19 Pro chip • Deep Blue',
        statusText: 'Subject to regional availability & eligibility',
        colors: [
            { name: 'Deep Blue', hex: '#2e3b52' },
            { name: 'Cosmic Orange', hex: '#d96b30' },
            { name: 'Silver', hex: '#e3e4e6' }
        ],
        storages: ['256 GB', '512 GB', '1 TB', '2 TB'],
        defaultStorage: '256 GB'
    },
    {
        id: 'iphoneair',
        category: 'iphone',
        tag: 'Latest • Ultra-Thin',
        name: 'iPhone Air',
        img: 'images/iphone-air-cropped.png',
        desc: '6.5-inch ProMotion OLED • 5.6mm Ultra-Thin • Sky Blue',
        statusText: 'Subject to regional availability & eligibility',
        colors: [
            { name: 'Sky Blue', hex: '#c5d8e8' },
            { name: 'Light Gold', hex: '#e5d9c3' },
            { name: 'Cloud White', hex: '#f4f4f6' },
            { name: 'Space Black', hex: '#222224' }
        ],
        storages: ['256 GB', '512 GB', '1 TB', '2 TB'],
        defaultStorage: '256 GB'
    },
    {
        id: 'iphone17',
        category: 'iphone',
        tag: 'Latest • Standard',
        name: 'iPhone 17',
        img: 'images/iphone-17.png',
        desc: '6.3-inch 120Hz ProMotion OLED • A19 chip • Dual 48MP',
        statusText: 'Subject to regional availability & eligibility',
        colors: [
            { name: 'Black', hex: '#2c2c2e' },
            { name: 'Mist Blue', hex: '#9ab4cc' },
            { name: 'Sage', hex: '#9fb39f' },
            { name: 'Lavender', hex: '#c7b8d6' }
        ],
        storages: ['256 GB', '512 GB', '1 TB'],
        defaultStorage: '256 GB'
    },
    {
        id: 'iphone16promax',
        category: 'iphone',
        tag: 'Smartphone',
        name: 'iPhone 16 Pro Max',
        img: 'https://i.imgur.com/Bmurnjp.png',
        desc: '6.9-inch Super Retina XDR • Titanium design • Up to 1 TB storage',
        statusText: 'Subject to regional availability & eligibility',
        colors: [
            { name: 'Desert Titanium', hex: '#c5a98d' },
            { name: 'Natural Titanium', hex: '#9f9b95' },
            { name: 'White Titanium', hex: '#f2f1ed' },
            { name: 'Black Titanium', hex: '#3b3a3e' }
        ],
        storages: ['256 GB', '512 GB', '1 TB', '2 TB'],
        defaultStorage: '1 TB'
    },
    {
        id: 'iphone16pro',
        category: 'iphone',
        tag: 'Smartphone',
        name: 'iPhone 16 Pro',
        img: 'https://i.imgur.com/C7gXZJl.png',
        desc: '6.3-inch Super Retina XDR • A18 Pro chip • Titanium finish',
        statusText: 'Subject to regional availability & eligibility',
        colors: [
            { name: 'Natural Titanium', hex: '#9f9b95' },
            { name: 'Desert Titanium', hex: '#c5a98d' },
            { name: 'White Titanium', hex: '#f2f1ed' },
            { name: 'Black Titanium', hex: '#3b3a3e' }
        ],
        storages: ['128 GB', '256 GB', '512 GB', '1 TB'],
        defaultStorage: '512 GB'
    },
    {
        id: 'iphone16plus',
        category: 'iphone',
        tag: 'Smartphone',
        name: 'iPhone 16 Plus',
        img: 'https://i.imgur.com/5GAPKHs.png',
        desc: '6.7-inch OLED display • Aluminium design • Action Button',
        statusText: 'Subject to regional availability & eligibility',
        colors: [
            { name: 'Ultramarine', hex: '#4f6ef7' },
            { name: 'Teal', hex: '#4ea8a8' },
            { name: 'Pink', hex: '#f3a6c8' },
            { name: 'Black', hex: '#2c2c2e' }
        ],
        storages: ['128 GB', '256 GB', '512 GB', '1 TB'],
        defaultStorage: '512 GB'
    },
    {
        id: 'iphone15promax',
        category: 'iphone',
        tag: 'Smartphone',
        name: 'iPhone 15 Pro Max',
        img: 'https://i.imgur.com/C7gXZJl.png',
        desc: '6.7-inch Super Retina XDR • 5x optical zoom • USB-C',
        statusText: 'Subject to regional availability & eligibility',
        colors: [
            { name: 'Black Titanium', hex: '#3b3a3e' },
            { name: 'Blue Titanium', hex: '#39465c' },
            { name: 'Natural Titanium', hex: '#9f9b95' },
            { name: 'White Titanium', hex: '#f2f1ed' }
        ],
        storages: ['256 GB', '512 GB', '1 TB', '2 TB'],
        defaultStorage: '256 GB'
    },
    {
        id: 'watchultra2',
        category: 'watch',
        tag: 'Wearable',
        name: 'Apple Watch Ultra 2',
        img: 'https://i.imgur.com/2U4dtoj.png',
        desc: '49mm Titanium Case • Dual-frequency GPS • Sapphire crystal',
        statusText: 'Subject to regional availability & eligibility',
        colors: [
            { name: 'Natural Titanium', hex: '#a5a19b' },
            { name: 'Black Titanium', hex: '#232325' }
        ],
        storages: ['49mm GPS+Cell', 'Ocean Band', 'Alpine Loop', 'Trail Loop'],
        defaultStorage: '49mm GPS+Cell'
    },
    {
        id: 'airpodspro2',
        category: 'audio',
        tag: 'Audio',
        name: 'AirPods Pro (2nd Gen)',
        img: 'https://i.imgur.com/CCSxuzP.png',
        desc: 'MagSafe Charging Case (USB-C) • Active Noise Cancellation',
        statusText: 'Subject to regional availability & eligibility',
        colors: [{ name: 'White', hex: '#f5f5f7' }],
        storages: ['USB-C Case', 'Standard', 'Gift Edition', 'Bundle'],
        defaultStorage: 'USB-C Case'
    },
    {
        id: 'watchseries10',
        category: 'watch',
        tag: 'Wearable',
        name: 'Apple Watch Series 10',
        img: 'https://i.imgur.com/wtSDuwG.png',
        desc: '46mm Wide-Angle OLED • Aluminium finish • Health sensors',
        statusText: 'Subject to regional availability & eligibility',
        colors: [
            { name: 'Jet Black', hex: '#1c1c1e' },
            { name: 'Rose Gold', hex: '#e4b8a6' },
            { name: 'Silver', hex: '#e3e4e6' }
        ],
        storages: ['42mm GPS', '46mm GPS', '42mm Cellular', '46mm Cellular'],
        defaultStorage: '46mm GPS'
    },
    {
        id: 'ipadprom4',
        category: 'ipad',
        tag: 'Tablet',
        name: 'iPad Pro M4 (13-inch)',
        img: 'https://i.imgur.com/R7s5bt6.png',
        desc: '13-inch Ultra Retina XDR Tandem OLED • Apple M4 chip',
        statusText: 'Subject to regional availability & eligibility',
        colors: [
            { name: 'Space Black', hex: '#2b2b2f' },
            { name: 'Silver', hex: '#e3e4e6' }
        ],
        storages: ['256 GB', '512 GB', '1 TB', '2 TB'],
        defaultStorage: '512 GB'
    }
];

const GIFT_CARDS = [
    { id: 'gc-1', category: 'shopping', tag: 'Shopping', brand: 'Amazon Gift Card', img: 'images/1683515577b67819cadd48b1796be797f19412a050.png', desc: 'Redeemable across eligible items on Amazon.com.', amounts: ['$50', '$100', '$250'], defaultAmount: '$100' },
    { id: 'gc-2', category: 'shopping', tag: 'Apple & Media', brand: 'iTunes Gift Card', img: 'images/168351558787a27e0fb81f743e6ed8a241ee9b27e4.png', desc: 'Apps, games, music, movies, and iCloud+ storage.', amounts: ['$100', '$250', '$500'], defaultAmount: '$500' },
    { id: 'gc-3', category: 'shopping', tag: 'Apps & Media', brand: 'Google Play ($200)', img: 'images/1683515587d7137bdf5e6ef50a1b25500a4729490f.png', desc: 'Android apps, games, books, and subscriptions.', amounts: ['$50', '$100', '$200'], defaultAmount: '$200' },
    { id: 'gc-4', category: 'gaming', tag: 'Console', brand: 'PlayStation Store', img: 'images/16835155847d885a68fbf01c3c98d346efa14d0a3c.png', desc: 'PlayStation Store games, add-ons, and wallet balance.', amounts: ['$50', '$100', '$200'], defaultAmount: '$100' },
    { id: 'gc-5', category: 'gaming', tag: 'PC Gaming', brand: 'Steam Wallet Card', img: 'images/1683515586181c716e649e0de5204b5d7537669473.png', desc: 'Add funds to Steam Wallet for PC games and content.', amounts: ['$50', '$100', '$200'], defaultAmount: '$100' },
    { id: 'gc-6', category: 'gaming', tag: 'Console', brand: 'Xbox Gift Card', img: 'images/1683515586bb993477f94e1a2cb20d215d6bc40809.png', desc: 'Redeemable for Xbox games, add-ons, and store items.', amounts: ['$50', '$100', '$200'], defaultAmount: '$100' },
    { id: 'gc-7', category: 'gaming', tag: 'Gaming', brand: 'Roblox Gift Card', img: 'images/168351558560a555c5564b1d3786b74d9ef861a760.png', desc: 'Digital Robux balance and virtual item redemption.', amounts: ['$25', '$50', '$100'], defaultAmount: '$100' },
    { id: 'gc-8', category: 'streaming', tag: 'Streaming', brand: 'Netflix Gift Card', img: 'images/16835155766b7de6286253f9137b8a8017235f8ff9.png', desc: 'Prepaid Netflix subscription balance.', amounts: ['$30', '$60', '$100'], defaultAmount: '$60' },
    { id: 'gc-9', category: 'streaming', tag: 'Music', brand: 'Spotify Gift Card', img: 'images/16835155776888048542b1aee83f60cada03b5e9fe.png', desc: 'Spotify Premium subscription balance across devices.', amounts: ['$30', '$60', '$100'], defaultAmount: '$60' },
    { id: 'gc-10', category: 'streaming', tag: 'Music', brand: 'Apple Music (12 Month)', img: 'images/16835155892ec64137df5b248ab76c47e25694999a.png', desc: '12-month Apple Music digital subscription voucher.', amounts: ['3 Mo', '6 Mo', '12 Mo'], defaultAmount: '12 Mo' },
    { id: 'gc-11', category: 'shopping', tag: 'Shopping', brand: 'eBay Gift Card', img: 'images/1683515578dc7bf3e6a1b096eb8992eaadef8c37fa.png', desc: 'Shop electronics, collectibles, and more on eBay.', amounts: ['$50', '$100', '$200'], defaultAmount: '$100' },
    { id: 'gc-12', category: 'shopping', tag: 'Digital Voucher', brand: 'Crypto Voucher', img: 'images/1683515577114fea203a24b08e7d746276dad9e428.png', desc: 'Digital voucher redeemable via supported platforms.', amounts: ['$50', '$100', '$200'], defaultAmount: '$100' },
    { id: 'gc-13', category: 'shopping', tag: 'Home & Retail', brand: 'The Home Depot', img: 'images/1683515579e9cef2557aa62295863fe0cc259ec90a.png', desc: 'Home improvement, tools, and appliances.', amounts: ['$50', '$100', '$200'], defaultAmount: '$100' },
    { id: 'gc-14', category: 'shopping', tag: 'Beauty & Retail', brand: 'Sephora Gift Card', img: 'images/1683515579b8f11cac60402fdfe438578c3bdc9519.png', desc: 'Skincare, beauty, and fragrance products.', amounts: ['$50', '$100', '$150'], defaultAmount: '$100' },
    { id: 'gc-15', category: 'shopping', tag: 'Apps & Media', brand: 'Google Play ($100)', img: 'images/16835155786f1b9ae97f0444022e99030b7660bb7d.png', desc: 'Apps, games, movies, and Google Play balance.', amounts: ['$25', '$50', '$100'], defaultAmount: '$100' },
    { id: 'gc-16', category: 'gaming', tag: 'Gaming', brand: 'Fortnite (5,000 V-Bucks)', img: 'images/16835162124327c5dd85b75f93ac5b40d83f7a0fc7.png', desc: 'Redeemable for Fortnite V-Bucks and in-game items.', amounts: ['1,000', '2,800', '5,000'], defaultAmount: '5,000' },
    { id: 'gc-17', category: 'gaming', tag: 'Gaming', brand: 'Fortnite (13,500 V-Bucks)', img: 'images/16835155804025a27ee677a002e9b9a9d00e60c803.png', desc: 'Large Fortnite V-Bucks digital redemption code.', amounts: ['5,000', '13,500'], defaultAmount: '13,500' },
    { id: 'gc-18', category: 'gaming', tag: 'Mobile Gaming', brand: 'PUBG Mobile (6000+2100 UC)', img: 'images/168351558813755e89e3f453a0ddc7fe24df7c8ff3.png', desc: 'PUBG Mobile UC digital top-up voucher.', amounts: ['1800 UC', '6000 UC'], defaultAmount: '6000 UC' },
    { id: 'gc-19', category: 'gaming', tag: 'PC & Console', brand: 'Minecraft Digital Card', img: 'images/16835155878748b3ee2e78d26f67f8a25ffdccbacc.png', desc: 'Minecraft game & Marketplace digital voucher.', amounts: ['$26.95', '$50'], defaultAmount: '$26.95' },
    { id: 'gc-20', category: 'subscriptions', tag: 'Subscription', brand: 'PlayStation Plus (1 Year)', img: 'images/1683515588d9add22281c8e75444fe5ae9fa465d51.png', desc: '12-month PlayStation Plus membership voucher.', amounts: ['3 Mo', '12 Mo'], defaultAmount: '12 Mo' },
    { id: 'gc-21', category: 'subscriptions', tag: 'Subscription', brand: 'PlayStation Now (12 Mo)', img: 'images/1683515580ffc9bf439ab9a1b6927ce97463eb2883.png', desc: '12-month PlayStation on-demand games voucher.', amounts: ['3 Mo', '12 Mo'], defaultAmount: '12 Mo' },
    { id: 'gc-22', category: 'gaming', tag: 'Gaming', brand: 'Razer Gold ($100)', img: 'images/16835155851a4468a359a9cb675ea185fcf71ab6d8.png', desc: 'Unified virtual credits for games and entertainment.', amounts: ['$50', '$100', '$200'], defaultAmount: '$100' },
    { id: 'gc-23', category: 'gaming', tag: 'PC Gaming', brand: 'World of Warcraft (60 Day)', img: 'images/1683515584aa0d151a43729454454784dfd0e78ed8.png', desc: '60-day World of Warcraft game time card.', amounts: ['30 Day', '60 Day'], defaultAmount: '60 Day' },
    { id: 'gc-24', category: 'gaming', tag: 'PC Gaming', brand: 'League of Legends / Riot', img: 'images/1683515584d23f7cda78a87917d071cfdcd80cd2a6.png', desc: 'Riot Games RP voucher for League of Legends.', amounts: ['$25', '$50', '$100'], defaultAmount: '$100' },
    { id: 'gc-25', category: 'gaming', tag: 'Gaming', brand: 'Karma Koin ($100)', img: 'images/1683515583c80a90818f98dd5b530d7658c670b29f.png', desc: 'Prepaid game card for supported online titles.', amounts: ['$25', '$50', '$100'], defaultAmount: '$100' },
    { id: 'gc-26', category: 'gaming', tag: 'Console', brand: 'Nintendo eShop ($50)', img: 'images/168351558269416cf617bfe6668e55ad8db023750d.png', desc: 'Redeemable for Nintendo Switch digital games.', amounts: ['$20', '$35', '$50'], defaultAmount: '$50' },
    { id: 'gc-27', category: 'subscriptions', tag: 'Subscription', brand: 'Nintendo Switch Online', img: 'images/168351558018d0f22b2a201cafa7446c84ebca10bd.png', desc: '12-month Nintendo Switch Online membership.', amounts: ['3 Mo', '12 Mo'], defaultAmount: '12 Mo' },
    { id: 'gc-28', category: 'gaming', tag: 'Gaming', brand: 'Webkinz ($25)', img: 'images/16835155821ce0b5e8da2485a766e01438af4c98cf.png', desc: 'Webkinz eStore points and virtual items.', amounts: ['$10', '$25'], defaultAmount: '$25' },
    { id: 'gc-29', category: 'gaming', tag: 'Virtual', brand: 'IMVU ($50)', img: 'images/1683515582188f681dceb4d54bb0ca2a44ecc5ae2e.png', desc: 'IMVU credits and VIP digital voucher.', amounts: ['$25', '$50'], defaultAmount: '$50' },
    { id: 'gc-30', category: 'subscriptions', tag: 'Subscription', brand: 'Xbox Live Gold (12 Mo)', img: 'images/1683515581c543e9517e74262f450f0d5c3c8a40d2.png', desc: '12-month Xbox Live Gold digital membership.', amounts: ['3 Mo', '12 Mo'], defaultAmount: '12 Mo' },
    { id: 'gc-31', category: 'subscriptions', tag: 'Subscription', brand: 'Xbox Game Pass (14 Day)', img: 'images/1683515581a1481b807a7aeaa03ec0d01cee167cc2.png', desc: '14-day Xbox Game Pass Ultimate trial voucher.', amounts: ['14 Day', '1 Mo'], defaultAmount: '14 Day' },
    { id: 'gc-32', category: 'subscriptions', tag: 'Subscription', brand: 'Xbox Game Pass (6 Mo)', img: 'images/168351557414a549caf2272daa52328b3e9a887196.png', desc: '6-month Xbox Game Pass digital membership.', amounts: ['3 Mo', '6 Mo'], defaultAmount: '6 Mo' },
    { id: 'gc-33', category: 'subscriptions', tag: 'Subscription', brand: 'EA Play (12 Month)', img: 'images/168351557317debab7cd0529195a1bd0f29aa07902.png', desc: '12-month EA Play membership for Xbox.', amounts: ['1 Mo', '12 Mo'], defaultAmount: '12 Mo' },
    { id: 'gc-34', category: 'streaming', tag: 'Movies', brand: 'Vudu Fandango ($100)', img: 'images/1683515579c0063555d35f573fa6a19c893cd3b1fc.png', desc: 'Rent or buy digital movies and TV shows.', amounts: ['$25', '$50', '$100'], defaultAmount: '$100' },
    { id: 'gc-35', category: 'streaming', tag: 'Streaming', brand: 'Hulu ($50)', img: 'images/1683515576889384a64b3805cd83a49235578d0c84.png', desc: 'Hulu streaming subscription balance.', amounts: ['$25', '$50', '$100'], defaultAmount: '$50' },
    { id: 'gc-36', category: 'streaming', tag: 'Sports', brand: 'MLB.TV (30 Day)', img: 'images/1683515575f94e95b5fa567adfe83d22866a026691.png', desc: '30-day MLB.TV live baseball streaming pass.', amounts: ['30 Day', 'Season'], defaultAmount: '30 Day' },
    { id: 'gc-37', category: 'streaming', tag: 'Anime', brand: 'Crunchyroll ($50)', img: 'images/16835155759bb03a1c8cd60dd03ce3c7cdfc3d5729.png', desc: 'Crunchyroll Premium anime streaming balance.', amounts: ['$25', '$50'], defaultAmount: '$50' },
    { id: 'gc-38', category: 'streaming', tag: 'Sports', brand: 'NFL Game Pass (Season)', img: 'images/1683515574519de4f41af72361cdc267ddb04ea418.png', desc: 'All-season NFL Game Pass digital access.', amounts: ['Monthly', 'Season'], defaultAmount: 'Season' },
    { id: 'gc-39', category: 'gaming', tag: 'Gaming', brand: 'Facebook Game Card ($50)', img: 'images/16835155751ab0f5a98bc7d5e1e6deb62a607666ac.png', desc: 'Redeemable for Facebook gaming credits.', amounts: ['$25', '$50'], defaultAmount: '$50' },
    { id: 'gc-40', category: 'subscriptions', tag: 'Credits', brand: 'Skype Credit ($25)', img: 'images/168351557339e3880a6a59b3ce405f9a101166b46a.png', desc: 'Prepaid Skype international calling credits.', amounts: ['$10', '$25'], defaultAmount: '$25' }
];

const selectedGiftAmounts = {};
const gridFilters = {};
let lastFocusedElement = null;
let modalState = { type: 'apple', opt1: '', opt2: '' };

function renderAppleCards(targetId, limit) {
    const el = document.getElementById(targetId);
    if (!el) return;
    const list = limit ? APPLE_PRODUCTS.slice(0, limit) : APPLE_PRODUCTS;
    gridFilters[targetId] = { category: 'all', query: '', total: list.length };
    el.innerHTML = list.map(p => `
        <article class="card" data-category="${p.category}" data-name="${p.name.toLowerCase()} ${p.desc.toLowerCase()}">
            <div>
                <div class="card-top-row">
                    <span class="card-tag">${p.tag}</span>
                    <span class="card-status">Standard Terms</span>
                </div>
                <h3>${p.name}</h3>
                <div class="card-media">
                    <img src="${p.img}" alt="${p.name}" loading="lazy" decoding="async">
                </div>
                <div class="card-desc">${p.desc}</div>
                <div class="card-meta-line">
                    <span>Option: ${p.defaultStorage}</span>
                    <span>Regional Delivery</span>
                </div>
            </div>
            <button type="button" class="btn btn-primary btn-full" onclick="openAppleModal('${p.id}')">Review &amp; Select</button>
        </article>
    `).join('');
    updateResultsCount(targetId, list.length, list.length);
}

function renderGiftCards(targetId, limit) {
    const el = document.getElementById(targetId);
    if (!el) return;
    const list = limit ? GIFT_CARDS.slice(0, limit) : GIFT_CARDS;
    gridFilters[targetId] = { category: 'all', query: '', total: list.length };
    el.innerHTML = list.map(g => {
        selectedGiftAmounts[g.id] = g.defaultAmount;
        return `
        <article class="card" data-category="${g.category}" data-name="${g.brand.toLowerCase()} ${g.desc.toLowerCase()}">
            <div>
                <div class="card-top-row">
                    <span class="card-tag">${g.tag}</span>
                    <span class="card-status">Digital Code</span>
                </div>
                <h3>${g.brand}</h3>
                <div class="card-media">
                    <img src="${g.img}" alt="${g.brand}" loading="lazy" decoding="async">
                </div>
                <div class="card-desc">${g.desc}</div>
                <div class="gc-amounts" role="group" aria-label="Select denomination">
                    ${g.amounts.map(amt => `
                        <button type="button" class="gc-amt-pill ${amt === g.defaultAmount ? 'active' : ''}" onclick="selectCardAmount('${g.id}', '${amt}', this)">${amt}</button>
                    `).join('')}
                </div>
                <div class="card-meta-line">
                    <span>Selected: <strong id="gc-price-${g.id}" style="color:var(--text-primary);font-weight:500;">${g.defaultAmount}</strong></span>
                    <span>Electronic Delivery</span>
                </div>
            </div>
            <button type="button" class="btn btn-primary btn-full" onclick="openGiftModal('${g.id}')">Review &amp; Select</button>
        </article>`;
    }).join('');
    updateResultsCount(targetId, list.length, list.length);
}

function selectCardAmount(id, amt, btn) {
    selectedGiftAmounts[id] = amt;
    const price = document.getElementById('gc-price-' + id);
    if (price) price.textContent = amt;
    btn.parentElement.querySelectorAll('.gc-amt-pill').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
}

function applyGridFilter(gridId) {
    const grid = document.getElementById(gridId);
    const state = gridFilters[gridId];
    if (!grid || !state) return;

    const existingEmpty = grid.querySelector('.empty-state');
    if (existingEmpty) existingEmpty.remove();

    let visibleCount = 0;
    grid.querySelectorAll('.card').forEach(c => {
        const catMatch = state.category === 'all' || c.dataset.category === state.category;
        const queryMatch = !state.query || c.dataset.name.includes(state.query);
        const show = catMatch && queryMatch;
        c.style.display = show ? 'flex' : 'none';
        if (show) visibleCount++;
    });

    if (visibleCount === 0) {
        const empty = document.createElement('div');
        empty.className = 'empty-state';
        empty.innerHTML = `
            <h3>No matching rewards found</h3>
            <p>Try clearing your search term or switching back to all categories.</p>
            <button type="button" class="btn btn-secondary" onclick="resetGridFilters('${gridId}')">Reset Filters</button>
        `;
        grid.appendChild(empty);
    }

    updateResultsCount(gridId, visibleCount, state.total);
}

function updateResultsCount(gridId, visible, total) {
    const el = document.getElementById(gridId + '-count');
    if (el) {
        el.textContent = `Showing ${visible} of ${total} items`;
    }
}

function filterCards(gridId, category, btn) {
    if (!gridFilters[gridId]) gridFilters[gridId] = { category: 'all', query: '', total: 0 };
    gridFilters[gridId].category = category;
    btn.parentElement.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    applyGridFilter(gridId);
}

function searchCards(gridId, query) {
    if (!gridFilters[gridId]) gridFilters[gridId] = { category: 'all', query: '', total: 0 };
    gridFilters[gridId].query = query.trim().toLowerCase();
    applyGridFilter(gridId);
}

function resetGridFilters(gridId) {
    if (!gridFilters[gridId]) return;
    gridFilters[gridId].category = 'all';
    gridFilters[gridId].query = '';
    const searchInput = document.querySelector('.search-box');
    if (searchInput) searchInput.value = '';
    const pills = document.querySelectorAll('.filter-pill');
    pills.forEach((p, idx) => p.classList.toggle('active', idx === 0));
    applyGridFilter(gridId);
}

function openAppleModal(productId) {
    const p = APPLE_PRODUCTS.find(x => x.id === productId);
    if (!p) return;
    modalState = { type: 'apple', opt1: p.colors[0].name, opt2: p.defaultStorage };

    document.getElementById('modal-badge').textContent = 'Product Configuration';
    document.getElementById('modal-title').textContent = p.name;
    document.getElementById('modal-visual').innerHTML = `<img src="${p.img}" alt="${p.name}">`;
    document.getElementById('modal-meta-specs').textContent = p.desc;
    document.getElementById('modal-stock-text').textContent = p.statusText;

    document.getElementById('modal-opt1-label').textContent = 'Finish';
    document.getElementById('modal-opt1-value').textContent = modalState.opt1;
    const c1 = document.getElementById('modal-opt1-choices');
    c1.className = 'color-options';
    c1.innerHTML = p.colors.map((c, idx) => `
        <button type="button" class="color-dot ${idx === 0 ? 'active' : ''}" style="background:${c.hex}" title="${c.name}" aria-label="Finish: ${c.name}" aria-pressed="${idx === 0 ? 'true' : 'false'}" onclick="updateOpt1('${c.name}', this)"></button>
    `).join('');

    document.getElementById('modal-opt2-label').textContent = 'Capacity / Variant';
    document.getElementById('modal-opt2-value').textContent = modalState.opt2;
    document.getElementById('modal-opt2-choices').innerHTML = p.storages.map(s => `
        <button type="button" class="opt-btn ${s === modalState.opt2 ? 'active' : ''}" onclick="updateOpt2('${s}', this)">${s}</button>
    `).join('');

    const btn = document.getElementById('modal-verify-btn');
    btn.textContent = 'Complete Request';
    btn.style.pointerEvents = 'auto';

    syncMetaTitle();
    showModal();
}

function openGiftModal(giftId) {
    const g = GIFT_CARDS.find(x => x.id === giftId);
    if (!g) return;
    const amt = selectedGiftAmounts[g.id] || g.defaultAmount;
    modalState = { type: 'gift', opt1: amt, opt2: 'United States' };

    document.getElementById('modal-badge').textContent = 'Digital Reward Configuration';
    document.getElementById('modal-title').textContent = g.brand;
    document.getElementById('modal-visual').innerHTML = `<img src="${g.img}" alt="${g.brand}">`;
    document.getElementById('modal-meta-specs').textContent = g.desc;
    document.getElementById('modal-stock-text').textContent = 'Subject to regional availability & eligibility';

    document.getElementById('modal-opt1-label').textContent = 'Denomination';
    document.getElementById('modal-opt1-value').textContent = modalState.opt1;
    const c1 = document.getElementById('modal-opt1-choices');
    c1.className = 'option-grid';
    c1.innerHTML = g.amounts.map(a => `
        <button type="button" class="opt-btn ${a === amt ? 'active' : ''}" onclick="updateOpt1('${a}', this, true)">${a}</button>
    `).join('');

    const regions = ['United States', 'United Kingdom', 'Canada', 'European Union'];
    document.getElementById('modal-opt2-label').textContent = 'Region';
    document.getElementById('modal-opt2-value').textContent = modalState.opt2;
    document.getElementById('modal-opt2-choices').innerHTML = regions.map(r => `
        <button type="button" class="opt-btn ${r === modalState.opt2 ? 'active' : ''}" onclick="updateOpt2('${r}', this)">${r}</button>
    `).join('');

    const btn = document.getElementById('modal-verify-btn');
    btn.textContent = 'Complete Request';
    btn.style.pointerEvents = 'auto';

    syncMetaTitle();
    showModal();
}

function updateOpt1(val, el) {
    modalState.opt1 = val;
    document.getElementById('modal-opt1-value').textContent = val;
    Array.from(el.parentElement.children).forEach(c => {
        c.classList.remove('active');
        if (c.hasAttribute('aria-pressed')) c.setAttribute('aria-pressed', 'false');
    });
    el.classList.add('active');
    if (el.hasAttribute('aria-pressed')) el.setAttribute('aria-pressed', 'true');
    syncMetaTitle();
}

function updateOpt2(val, el) {
    modalState.opt2 = val;
    document.getElementById('modal-opt2-value').textContent = val;
    Array.from(el.parentElement.children).forEach(c => c.classList.remove('active'));
    el.classList.add('active');
    syncMetaTitle();
}

function syncMetaTitle() {
    document.getElementById('modal-meta-title').textContent = `${modalState.opt1} • ${modalState.opt2}`;
}

function showModal() {
    const m = document.getElementById('claim-modal');
    if (m) {
        lastFocusedElement = document.activeElement;
        m.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        const closeBtn = m.querySelector('.modal-close');
        if (closeBtn) closeBtn.focus();
    }
}

function closeModal() {
    const m = document.getElementById('claim-modal');
    if (m && m.style.display === 'flex') {
        m.style.display = 'none';
        document.body.style.overflow = 'auto';
        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
            lastFocusedElement.focus();
        }
    }
}

document.addEventListener('keydown', function(e) {
    const m = document.getElementById('claim-modal');
    if (!m || m.style.display !== 'flex') return;
    if (e.key === 'Escape') {
        closeModal();
        return;
    }
    if (e.key === 'Tab') {
        const focusable = Array.from(m.querySelectorAll('button, [href], input, [tabindex]:not([tabindex="-1"])')).filter(el => el.offsetParent !== null);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    }
});

function triggerLocker(btn) {
    if (btn) {
        btn.innerHTML = '<span class="spinner"></span> Loading Partner Requirements...';
        btn.style.pointerEvents = 'none';
    }
    setTimeout(function() {
        try {
            if (typeof _GK === 'function') {
                _GK();
            } else if (window.CPABUILDContentLocker) {
                window.CPABUILDContentLocker();
            } else {
                alert('Partner verification gateway loaded. Please review and complete the listed requirements.');
                if (btn) {
                    btn.textContent = 'Complete Request';
                    btn.style.pointerEvents = 'auto';
                }
            }
        } catch (e) {
            console.error('Gateway trigger error:', e);
        }
    }, 350);
}

function toggleTheme() {
    const html = document.documentElement;
    const current = html.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    updateThemeLabel(next);
    try { localStorage.setItem('rewards_hub_theme', next); } catch (e) {}
}

function updateThemeLabel(theme) {
    const btnText = document.getElementById('theme-toggle-text');
    if (btnText) btnText.textContent = theme === 'dark' ? 'Light' : 'Dark';
}

function toggleMobileMenu() {
    const drawer = document.getElementById('mobile-drawer');
    const btn = document.getElementById('mobile-menu-btn');
    if (!drawer || !btn) return;
    const isOpen = drawer.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
}

function toggleFaq(trigger) {
    const item = trigger.closest('.faq-item');
    const panel = item.querySelector('.faq-panel');
    const isOpen = item.classList.toggle('open');
    trigger.setAttribute('aria-expanded', String(isOpen));
    panel.style.maxHeight = isOpen ? panel.scrollHeight + 'px' : null;
}

function initFaqKeyboard() {
    const triggers = Array.from(document.querySelectorAll('.faq-trigger'));
    if (!triggers.length) return;
    triggers.forEach((btn, idx) => {
        btn.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                triggers[(idx + 1) % triggers.length].focus();
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                triggers[(idx - 1 + triggers.length) % triggers.length].focus();
            } else if (e.key === 'Home') {
                e.preventDefault();
                triggers[0].focus();
            } else if (e.key === 'End') {
                e.preventDefault();
                triggers[triggers.length - 1].focus();
            }
        });
    });
}

function initScrollEffects() {
    const nav = document.getElementById('site-nav');
    if (nav) {
        window.addEventListener('scroll', () => {
            nav.classList.toggle('scrolled', window.scrollY > 8);
        }, { passive: true });
    }

    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
        els.forEach(el => el.classList.add('visible'));
        return;
    }
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });
    els.forEach(el => observer.observe(el));
}

(function init() {
    try {
        const saved = localStorage.getItem('rewards_hub_theme');
        if (saved) {
            document.documentElement.setAttribute('data-theme', saved);
            updateThemeLabel(saved);
        }
    } catch (e) {}
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            initScrollEffects();
            initFaqKeyboard();
            renderAdSlots();
        });
    } else {
        initScrollEffects();
        initFaqKeyboard();
        renderAdSlots();
    }
})();

function renderAdSlots() {
    const slots = document.querySelectorAll('.ad-slot[data-ad]');
    if (!slots.length) return;
    const vw = window.innerWidth || 1024;

    const configs = {
        'leaderboard-a': vw >= 768
            ? { key: '31b474705ca77a8b3056393eff9f69f3', w: 728, h: 90 }
            : vw >= 500
                ? { key: '3d71c73311a286bd3beaaee53294e175', w: 468, h: 60 }
                : { key: '6acdd8e77d21da796074d67d23eeaea2', w: 300, h: 250 },
        'leaderboard-b': vw >= 768
            ? { key: 'b8340ac04475228bed7bd8167e4ef8f0', w: 728, h: 90 }
            : vw >= 500
                ? { key: 'd69b4170fa2691d6876bfe044a2af404', w: 468, h: 60 }
                : { key: '3d08272d2ddced66c4c8b12af1e96795', w: 300, h: 250 },
        'rect-a': { key: '6acdd8e77d21da796074d67d23eeaea2', w: 300, h: 250 },
        'rect-b': { key: '3d08272d2ddced66c4c8b12af1e96795', w: 300, h: 250 }
    };

    slots.forEach(slot => {
        const cfg = configs[slot.dataset.ad];
        if (!cfg) return;
        const iframe = document.createElement('iframe');
        iframe.width = cfg.w;
        iframe.height = cfg.h;
        iframe.scrolling = 'no';
        iframe.loading = 'lazy';
        iframe.title = 'Advertisement';
        iframe.srcdoc = `<!DOCTYPE html><html><body style="margin:0;padding:0;overflow:hidden;background:transparent;"><script>atOptions={'key':'${cfg.key}','format':'iframe','height':${cfg.h},'width':${cfg.w},'params':{}};<\/script><script data-cfasync="false" src="https://bellnewyork.org/22/${cfg.key}"><\/script></body></html>`;

        slot.innerHTML = '<span class="ad-label">Advertisement</span><div class="ad-box"></div>';
        slot.querySelector('.ad-box').appendChild(iframe);
    });
}
