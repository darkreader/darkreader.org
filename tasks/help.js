// @ts-check

const fs = require('fs-extra');
const {marked} = require('marked');

/**
 * @param {string} text
 * @param {string} find
 * @param {string} replace
 * @returns {string}
 */
function replace(text, find, replace) {
    return text.split(find).join(replace);
}

const NOT_LOCALES = new Set(['mobile', 'plus', 'v5']);

/**
 * @param {string} text
 * @returns {string}
 */
function escapeAttr(text) {
    return text
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

/**
 * @param {string} text
 * @returns {string}
 */
function decodeEntities(text) {
    return text
        .replace(/&quot;/g, '"')
        .replace(/&#0?39;/g, "'")
        .replace(/&#x27;/gi, "'")
        .replace(/&nbsp;/g, ' ')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&');
}

/**
 * @param {string} html
 * @param {string} fallback
 * @returns {string}
 */
function extractDescription(html, fallback) {
    let text = decodeEntities(html
        .replace(/<script[\s\S]*?<\/script>/gi, '')
        .replace(/<style[\s\S]*?<\/style>/gi, '')
        .replace(/<\/li>/gi, ', ') // comma-separate list items
        .replace(/<[^>]+>/g, ' '))
        .replace(/\s+/g, ' ')
        .replace(/\s+,/g, ',') // no space before a comma
        .replace(/(?:,\s*)+/g, ', ') // collapse repeated commas
        .replace(/^[\s,]+/, '')
        .trim();
    if (!text) {
        return fallback;
    }
    if (text.length > 160) {
        const windowText = text.substring(0, 160);
        const lastDot = windowText.lastIndexOf('. '); // end of a sentence
        const lastComma = windowText.lastIndexOf(',');
        if (lastDot >= 0 && lastDot >= lastComma) {
            text = windowText.substring(0, lastDot + 1); // keep the period
        } else if (lastComma > 0) {
            text = windowText.substring(0, lastComma); // drop the dangling item
        } else {
            text = windowText.replace(/\s+\S*$/, ''); // fall back to a word boundary
        }
    }
    return text.replace(/[\s,]+$/, '');
}

async function getTopics() {
    /** @type {{locale: string, help: string, language: string, topic: string}[]} */
    const topics = [];

    const list = await fs.readdir('src/help/topics');
    for (let name of list) {
        if (!name.endsWith('.md')) {
            continue;
        }

        const locale = name.substring(0, name.lastIndexOf('.'));
        const markdown = await fs.readFile(`src/help/topics/${locale}.md`, {encoding: 'utf8'});
        const helpLine = markdown.substring(0, markdown.indexOf('\n'));
        const helpMatch = helpLine.match(/^#\s*(.*?)\s*\(/);
        const languageMatch = helpLine.match(/\((.+)\)/);
        if (!helpMatch || !languageMatch) {
            throw new Error(`Invalid help header in ${locale}.md: "${helpLine}"`);
        }
        const help = helpMatch[1];
        const language = languageMatch[1];
        const topic = markdown.substring(markdown.indexOf('\n', markdown.indexOf('\n') + 1) + 1);

        topics.push({locale, help, language, topic});
    }

    return topics;
}

async function writeTopics() {
    const topics = await getTopics();

    const template = await fs.readFile('src/help/topic.html', {encoding: 'utf8'});

    const hreflangLinks = topics
        .map(({locale}) => locale)
        .filter((locale) => !NOT_LOCALES.has(locale))
        .map((locale) => `<link rel="alternate" hreflang="${locale}" href="https://darkreader.org/help/${locale}/" />`)
        .concat('<link rel="alternate" hreflang="x-default" href="https://darkreader.org/help/en/" />')
        .join('\n    ');

    /**
     * @param {{locale: string, help: string, topic: string}} topic
     */
    async function writeTopic({locale, help, topic}) {
        const topicHTML = /** @type {string} */ (marked(topic));
        const description = escapeAttr(extractDescription(topicHTML, `${help} - Dark Reader`));
        const hreflang = NOT_LOCALES.has(locale) ? '' : hreflangLinks;
        const lang = NOT_LOCALES.has(locale) ? 'en' : locale;

        let result = template;
        result = replace(result, '$LANG', lang);
        result = replace(result, '$LOCALE', locale);
        result = replace(result, '$HELP', help);
        result = replace(result, '$DESCRIPTION', description);
        result = replace(result, '$HREFLANG', hreflang);
        result = replace(result, '$TOPIC', topicHTML);
        await fs.outputFile(`www/help/${locale}/index.html`, result, {encoding: 'utf8'});
    }

    for (let topic of topics) {
        await writeTopic(topic);
    }
}

async function writeIndex() {
    const topics = await getTopics();

    const listItemRegex = /\$LIST-ITEM-START([\s\S]*?)\$LIST-ITEM-END/;
    const index = await fs.readFile('src/help/index.html', {encoding: 'utf8'});
    const listItemMatch = listItemRegex.exec(index);
    if (!listItemMatch) {
        throw new Error('Missing $LIST-ITEM-START/$LIST-ITEM-END markers in src/help/index.html');
    }
    const listItemTemplate = listItemMatch[1];
    const list = topics.map(({locale, language, help}) => {
        let result = listItemTemplate;
        result = replace(result, '$LOCALE', locale);
        result = replace(result, '$LANGUAGE', language);
        result = replace(result, '$HELP', help);
        return result;
    }).join('');
    await fs.outputFile(`www/help/index.html`, index.replace(listItemRegex, list), {encoding: 'utf8'});
}

Promise.all([
    writeTopics(),
    writeIndex(),
])
    .then(() => console.info('\x1b[32m', 'Help done', '\x1b[0m'))
    .catch((err) => console.error('\x1b[31m', err, '\x1b[0m'));
