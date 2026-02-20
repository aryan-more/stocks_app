export const NAV_ITEMS = [
    { href: '/', label: 'Dashboard' },
    { href: '/search', label: 'Search' },
    { href: '/watchlist', label: 'Watchlist' },
];

// Sign-up form select options
export const INVESTMENT_GOALS = [
    { value: 'Growth', label: 'Growth' },
    { value: 'Income', label: 'Income' },
    { value: 'Balanced', label: 'Balanced' },
    { value: 'Conservative', label: 'Conservative' },
];

export const RISK_TOLERANCE_OPTIONS = [
    { value: 'Low', label: 'Low' },
    { value: 'Medium', label: 'Medium' },
    { value: 'High', label: 'High' },
];

export const PREFERRED_INDUSTRIES = [
    { value: 'Technology', label: 'Technology' },
    { value: 'Healthcare', label: 'Healthcare' },
    { value: 'Finance', label: 'Finance' },
    { value: 'Energy', label: 'Energy' },
    { value: 'Consumer Goods', label: 'Consumer Goods' },
];

export const ALERT_TYPE_OPTIONS = [
    { value: 'upper', label: 'Upper' },
    { value: 'lower', label: 'Lower' },
];

export const CONDITION_OPTIONS = [
    { value: 'greater', label: 'Greater than (>)' },
    { value: 'less', label: 'Less than (<)' },
];

// TradingView Charts
export const MARKET_OVERVIEW_WIDGET_CONFIG = {
    colorTheme: 'dark', // dark mode
    dateRange: '12M', // last 12 months
    locale: 'en', // language
    largeChartUrl: '', // link to a large chart if needed
    isTransparent: true, // makes background transparent
    showFloatingTooltip: true, // show tooltip on hover
    plotLineColorGrowing: '#0FEDBE', // line color when price goes up
    plotLineColorFalling: '#0FEDBE', // line color when price falls
    gridLineColor: 'rgba(240, 243, 250, 0)', // grid line color
    scaleFontColor: '#DBDBDB', // font color for scale
    belowLineFillColorGrowing: 'rgba(41, 98, 255, 0.12)', // fill under line when growing
    belowLineFillColorFalling: 'rgba(41, 98, 255, 0.12)', // fill under line when falling
    belowLineFillColorGrowingBottom: 'rgba(41, 98, 255, 0)',
    belowLineFillColorFallingBottom: 'rgba(41, 98, 255, 0)',
    symbolActiveColor: 'rgba(15, 237, 190, 0.05)', // highlight color for active symbol
    tabs: [
        {
            "title": "Banking & Financial Services",
            "symbols": [
                { "s": "BSE:HDFCBANK", "d": "HDFC Bank" },
                { "s": "BSE:ICICIBANK", "d": "ICICI Bank" },
                { "s": "BSE:SBIN", "d": "State Bank of India" },
                { "s": "BSE:AXISBANK", "d": "Axis Bank" },
                { "s": "BSE:KOTAKBANK", "d": "Kotak Mahindra Bank" },
                { "s": "BSE:INDUSINDBK", "d": "IndusInd Bank" },
                { "s": "BSE:BAJFINANCE", "d": "Bajaj Finance" },
                { "s": "BSE:BAJAJFINSV", "d": "Bajaj Finserv" },
                { "s": "BSE:SBILIFE", "d": "SBI Life Insurance" },
                { "s": "BSE:HDFCLIFE", "d": "HDFC Life Insurance" }
            ]
        },
        {
            "title": "Information Technology",
            "symbols": [
                { "s": "BSE:TCS", "d": "Tata Consultancy Services" },
                { "s": "BSE:INFY", "d": "Infosys" },
                { "s": "BSE:HCLTECH", "d": "HCL Technologies" },
                { "s": "BSE:WIPRO", "d": "Wipro" },
                { "s": "BSE:TECHM", "d": "Tech Mahindra" }
            ]
        },
        {
            "title": "Oil & Gas",
            "symbols": [
                { "s": "BSE:RELIANCE", "d": "Reliance Industries" },
                { "s": "BSE:ONGC", "d": "Oil & Natural Gas Corporation" },
                { "s": "BSE:BPCL", "d": "Bharat Petroleum Corporation" }
            ]
        },
        {
            "title": "FMCG",
            "symbols": [
                { "s": "BSE:HINDUNILVR", "d": "Hindustan Unilever" },
                { "s": "BSE:ITC", "d": "ITC" },
                { "s": "BSE:NESTLEIND", "d": "Nestle India" },
                { "s": "BSE:BRITANNIA", "d": "Britannia Industries" },
                { "s": "BSE:TATACONSUM", "d": "Tata Consumer Products" }
            ]
        },
        {
            "title": "Automobile",
            "symbols": [
                { "s": "BSE:MARUTI", "d": "Maruti Suzuki" },
                { "s": "BSE:TATAMOTORS", "d": "Tata Motors" },
                { "s": "BSE:M&M", "d": "Mahindra & Mahindra" },
                { "s": "BSE:HEROMOTOCO", "d": "Hero MotoCorp" },
                { "s": "BSE:EICHERMOT", "d": "Eicher Motors" }
            ]
        },
        {
            "title": "Pharmaceuticals & Healthcare",
            "symbols": [
                { "s": "BSE:SUNPHARMA", "d": "Sun Pharmaceutical Industries" },
                { "s": "BSE:DRREDDY", "d": "Dr. Reddy's Laboratories" },
                { "s": "BSE:CIPLA", "d": "Cipla" },
                { "s": "BSE:DIVISLAB", "d": "Divi's Laboratories" },
                { "s": "BSE:APOLLOHOSP", "d": "Apollo Hospitals" }
            ]
        },
        {
            "title": "Metals & Mining",
            "symbols": [
                { "s": "BSE:TATASTEEL", "d": "Tata Steel" },
                { "s": "BSE:HINDALCO", "d": "Hindalco Industries" },
                { "s": "BSE:JSWSTEEL", "d": "JSW Steel" }
            ]
        },
        {
            "title": "Infrastructure & Cement",
            "symbols": [
                { "s": "BSE:ULTRACEMCO", "d": "UltraTech Cement" },
                { "s": "BSE:LT", "d": "Larsen & Toubro" },
                { "s": "BSE:GRASIM", "d": "Grasim Industries" },
                { "s": "BSE:SHREECEM", "d": "Shree Cement" }
            ]
        },
        {
            "title": "Telecom",
            "symbols": [
                { "s": "BSE:BHARTIARTL", "d": "Bharti Airtel" }
            ]
        },
        {
            "title": "Power & Utilities",
            "symbols": [
                { "s": "BSE:NTPC", "d": "NTPC" },
                { "s": "BSE:POWERGRID", "d": "Power Grid Corporation of India" }
            ]
        }
    ]
    ,
    support_host: 'https://www.tradingview.com', // TradingView host
    backgroundColor: '#141414', // background color
    width: '100%', // full width
    height: 600, // height in px
    showSymbolLogo: true, // show logo next to symbols
    showChart: true, // display mini chart
};

export const HEATMAP_WIDGET_CONFIG = {
    "dataSource": "SENSEX",
    blockSize: 'market_cap_basic',
    blockColor: 'change',
    grouping: 'sector',
    isTransparent: true,
    locale: 'en',
    symbolUrl: '',
    colorTheme: 'dark',
    exchanges: [],
    hasTopBar: false,
    isDataSetEnabled: false,
    isZoomEnabled: true,
    hasSymbolTooltip: true,
    isMonoSize: false,
    width: '100%',
    height: '600',
};


// export const HEATMAP_WIDGET_CONFIG = {
//     "dataSource": "SENSEX",
//     "blockSize": "market_cap_basic",
//     "blockColor": "change",
//     "grouping": "sector",
//     "locale": "en",
//     "symbolUrl": "",
//     "colorTheme": "dark",
//     "exchanges": [],
//     "hasTopBar": false,
//     "isDataSetEnabled": false,
//     "isZoomEnabled": true,
//     "hasSymbolTooltip": true,
//     "isMonoSize": false,
//     "width": "100%",
//     "height": "100%"
// };
export const TOP_STORIES_WIDGET_CONFIG = {
    displayMode: 'regular',
    feedMode: 'market',
    colorTheme: 'dark',
    isTransparent: true,
    country: "IN",
    locale: 'en',
    market: 'stock',
    width: '100%',
    height: '600',
};

export const MARKET_DATA_WIDGET_CONFIG = {
    title: 'Stocks',
    width: '100%',
    height: 600,
    locale: 'en',
    showSymbolLogo: true,
    colorTheme: 'dark',
    isTransparent: false,
    backgroundColor: '#0F0F0F',
    symbolsGroups: [
        {
            "name": "Banking & Financial Services",
            "symbols": [
                { name: "BSE:HDFCBANK", displayName: "HDFC Bank" },
                { name: "BSE:ICICIBANK", displayName: "ICICI Bank" },
                { name: "BSE:SBIN", displayName: "State Bank of India" },
                { name: "BSE:AXISBANK", displayName: "Axis Bank" },
                { name: "BSE:KOTAKBANK", displayName: "Kotak Mahindra Bank" },
                { name: "BSE:INDUSINDBK", displayName: "IndusInd Bank" },
                { name: "BSE:BAJFINANCE", displayName: "Bajaj Finance" },
                { name: "BSE:BAJAJFINSV", displayName: "Bajaj Finserv" },
                { name: "BSE:SBILIFE", displayName: "SBI Life Insurance" },
                { name: "BSE:HDFCLIFE", displayName: "HDFC Life Insurance" }
            ]
        },
        {
            "name": "Information Technology",
            "symbols": [
                { name: "BSE:TCS", displayName: "Tata Consultancy Services" },
                { name: "BSE:INFY", displayName: "Infosys" },
                { name: "BSE:HCLTECH", displayName: "HCL Technologies" },
                { name: "BSE:WIPRO", displayName: "Wipro" },
                { name: "BSE:TECHM", displayName: "Tech Mahindra" }
            ]
        },
        {
            "name": "Oil & Gas",
            "symbols": [
                { name: "BSE:RELIANCE", displayName: "Reliance Industries" },
                { name: "BSE:ONGC", displayName: "Oil & Natural Gas Corporation" },
                { name: "BSE:BPCL", displayName: "Bharat Petroleum Corporation" }
            ]
        },
        {
            "name": "FMCG",
            "symbols": [
                { name: "BSE:HINDUNILVR", displayName: "Hindustan Unilever" },
                { name: "BSE:ITC", displayName: "ITC" },
                { name: "BSE:NESTLEIND", displayName: "Nestle India" },
                { name: "BSE:BRITANNIA", displayName: "Britannia Industries" },
                { name: "BSE:TATACONSUM", displayName: "Tata Consumer Products" }
            ]
        },
        {
            "name": "Automobile",
            "symbols": [
                { name: "BSE:MARUTI", displayName: "Maruti Suzuki" },
                { name: "BSE:TATAMOTORS", displayName: "Tata Motors" },
                { name: "BSE:M&M", displayName: "Mahindra & Mahindra" },
                { name: "BSE:HEROMOTOCO", displayName: "Hero MotoCorp" },
                { name: "BSE:EICHERMOT", displayName: "Eicher Motors" }
            ]
        },
        {
            "name": "Pharmaceuticals & Healthcare",
            "symbols": [
                { name: "BSE:SUNPHARMA", displayName: "Sun Pharmaceutical Industries" },
                { name: "BSE:DRREDDY", displayName: "Dr. Reddy's Laboratories" },
                { name: "BSE:CIPLA", displayName: "Cipla" },
                { name: "BSE:DIVISLAB", displayName: "Divi's Laboratories" },
                { name: "BSE:APOLLOHOSP", displayName: "Apollo Hospitals" }
            ]
        },
        {
            "name": "Metals & Mining",
            "symbols": [
                { name: "BSE:TATASTEEL", displayName: "Tata Steel" },
                { name: "BSE:HINDALCO", displayName: "Hindalco Industries" },
                { name: "BSE:JSWSTEEL", displayName: "JSW Steel" }
            ]
        },
        {
            "name": "Infrastructure & Cement",
            "symbols": [
                { name: "BSE:ULTRACEMCO", displayName: "UltraTech Cement" },
                { name: "BSE:LT", displayName: "Larsen & Toubro" },
                { name: "BSE:GRASIM", displayName: "Grasim Industries" },
                { name: "BSE:SHREECEM", displayName: "Shree Cement" }
            ]
        },
        {
            "name": "Telecom",
            "symbols": [
                { name: "BSE:BHARTIARTL", displayName: "Bharti Airtel" }
            ]
        },
        {
            "name": "Power & Utilities",
            "symbols": [
                { name: "BSE:NTPC", displayName: "NTPC" },
                { name: "BSE:POWERGRID", displayName: "Power Grid Corporation of India" }
            ]
        }
    ],
};

export const SYMBOL_INFO_WIDGET_CONFIG = (symbol: string) => ({
    symbol: symbol.toUpperCase(),
    colorTheme: 'dark',
    isTransparent: true,
    locale: 'en',
    width: '100%',
    height: 170,
});

export const CANDLE_CHART_WIDGET_CONFIG = (symbol: string) => ({
    allow_symbol_change: false,
    calendar: false,
    details: true,
    hide_side_toolbar: true,
    hide_top_toolbar: false,
    hide_legend: false,
    hide_volume: false,
    hotlist: false,
    interval: 'D',
    locale: 'en',
    save_image: false,
    style: 1,
    symbol: symbol.toUpperCase(),
    theme: 'dark',
    timezone: 'Etc/UTC',
    backgroundColor: '#141414',
    gridColor: '#141414',
    watchlist: [],
    withdateranges: false,
    compareSymbols: [],
    studies: [],
    width: '100%',
    height: 600,
});

export const BASELINE_WIDGET_CONFIG = (symbol: string) => ({
    allow_symbol_change: false,
    calendar: false,
    details: false,
    hide_side_toolbar: true,
    hide_top_toolbar: false,
    hide_legend: false,
    hide_volume: false,
    hotlist: false,
    interval: 'D',
    locale: 'en',
    save_image: false,
    style: 10,
    symbol: symbol.toUpperCase(),
    theme: 'dark',
    timezone: 'Etc/UTC',
    backgroundColor: '#141414',
    gridColor: '#141414',
    watchlist: [],
    withdateranges: false,
    compareSymbols: [],
    studies: [],
    width: '100%',
    height: 600,
});

export const TECHNICAL_ANALYSIS_WIDGET_CONFIG = (symbol: string) => ({
    symbol: symbol.toUpperCase(),
    colorTheme: 'dark',
    isTransparent: 'true',
    locale: 'en',
    width: '100%',
    height: 400,
    interval: '1h',
    largeChartUrl: '',
});

export const COMPANY_PROFILE_WIDGET_CONFIG = (symbol: string) => ({
    symbol: symbol.toUpperCase(),
    colorTheme: 'dark',
    isTransparent: 'true',
    locale: 'en',
    width: '100%',
    height: 440,
});

export const COMPANY_FINANCIALS_WIDGET_CONFIG = (symbol: string) => ({
    symbol: symbol.toUpperCase(),
    colorTheme: 'dark',
    isTransparent: 'true',
    locale: 'en',
    width: '100%',
    height: 464,
    displayMode: 'regular',
    largeChartUrl: '',
});

export const POPULAR_STOCK_SYMBOLS = [
    // Tech Giants (the big technology companies)
    'AAPL',
    'MSFT',
    'GOOGL',
    'AMZN',
    'TSLA',
    'META',
    'NVDA',
    'NFLX',
    'ORCL',
    'CRM',

    // Growing Tech Companies
    'ADBE',
    'INTC',
    'AMD',
    'PYPL',
    'UBER',
    'ZOOM',
    'SPOT',
    'SQ',
    'SHOP',
    'ROKU',

    // Newer Tech Companies
    'SNOW',
    'PLTR',
    'COIN',
    'RBLX',
    'DDOG',
    'CRWD',
    'NET',
    'OKTA',
    'TWLO',
    'ZM',

    // Consumer & Delivery Apps
    'DOCU',
    'PTON',
    'PINS',
    'SNAP',
    'LYFT',
    'DASH',
    'ABNB',
    'RIVN',
    'LCID',
    'NIO',

    // International Companies
    'XPEV',
    'LI',
    'BABA',
    'JD',
    'PDD',
    'TME',
    'BILI',
    'DIDI',
    'GRAB',
    'SE',
];

export const NO_MARKET_NEWS =
    '<p class="mobile-text" style="margin:0 0 20px 0;font-size:16px;line-height:1.6;color:#4b5563;">No market news available today. Please check back tomorrow.</p>';

export const WATCHLIST_TABLE_HEADER = [
    'Company',
    'Symbol',
    'Price',
    'Change',
    'Market Cap',
    'P/E Ratio',
    'Alert',
    'Action',
];