const database = {
    p1: {
        id: "p1",
        author: { name: "Mira", email: "mira@trendpulse.dev", verified: true },
        content: "Meet @sara at the hub #js #async",
        engagement: { likes: 12, shares: 2, comments: 4 },
        createdAt: "2026-04-01T09:00:00.000Z"
    },
    p2: {
        id: "p2",
        author: { name: "Rami", email: "invalid-email", verified: false },
        content: "Checkout #node tutorials",
        engagement: { likes: 3 },
        createdAt: "2026-04-02T11:30:00.000Z"
    }
};
/**
 * Transforms post data for UI consumption using Destructuring and Spread
 * @param {Object} post 
 */
function describePostForUi(post) {
    const { author: { name: authorName } } = post;

    const merged = {
        ...post,
        meta: { channel: "web" }
    };

    const keysCount = Object.keys(merged).length;

    return {
        title: post.id,
        authorName,
        keysCount
    };
}

const post = {
    id: "p1",
    author: { name: "Mira", email: "mira@trendpulse.dev", verified: true },
    content: "hi"
};

console.log(describePostForUi(post));


function getEngagementTotals(post) {
    return {
        likes: post ?.engagement ?.likes ?? 0,

        shares: post ?.engagement ?.shares ?? 0,

        comments: post ?.engagement ?.comments ?? 0
    };
}


const x = { engagement: { likes: 5, shares: 1 } };
const y = { engagement: { likes: 2 } };
const z = {}; // حالة اختبار إضافية: منشور بدون بيانات تفاعل أصلاً

console.log(getEngagementTotals(x)); // المخرج: { likes: 5, shares: 1, comments: 0 }
console.log(getEngagementTotals(y)); // المخرج: { likes: 2, shares: 0, comments: 0 }
console.log(getEngagementTotals(z)); // المخرج: { likes: 0, shares: 0, comments: 0 }
/**
 * Simulation of an asynchronous data fetch
 * @param {string} id 
 * @returns {Promise}
 */
function fetchPostById(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (database[id]) {
                resolve({...database[id] });
            } else {
                reject("NOT_FOUND");
            }
        }, 30);
    });
}
// console.log(fetchPostById("p1")) //pending;
/**
 * Demonstrates proper Async/Await flow with error handling
 */
async function demoFetch() {
    try {
        console.log(" loading ...");
        const post = await fetchPostById("p99");
        console.log("find post", post);
    } catch (error) {
        console.error("erroe:", error);
    } finally {
        console.log("done");
    }
}

demoFetch();
//===============================================
const emailOk = /^[\w.-]+@[\w.-]+\.\w{2,}$/;
const hashTag = /#[\w؀-ۿ]+/g;
const mention = /@[\w]+/g;
/**
 * Analyzes post text to validate email and extract tags/mentions
 * @param {Object} post 
 */

function analyzePostText(post) {
    const emailValid = emailOk.test(post.author.email);

    const tags = post.content.match(hashTag) || [];

    // 3. استخراج المنشن
    const mentions = post.content.match(mention) || [];

    return { emailValid, tags, mentions };
}

// تجربة على المنشور p1
console.log(analyzePostText(database.p1));
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4")
    //=========function formatIsoDateOnly(iso) {
    /**
     * Formats ISO date to a readable YYYY-MM-DD format
     * @param {string} iso 
     */
function formatIsoDateOnly(iso) {
    const d = new Date(iso);

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');

    return `date: ${year}-${month}-${day}`;
}
console.log(formatIsoDateOnly("2026-04-04T10:00:00.000Z"));

function startRefreshDemo(onTick) {
    let n = 0;
    const id = setInterval(() => {
        n++;
        onTick(n);
        if (n >= 3) clearInterval(id);
    }, 200);
}
startRefreshDemo((num) => {
    console.log(" num:", num);
});
//===================

async function runTrendPulsePhase2() {
    const ids = ["p1", "p2"];
    let loaded = 0;
    let validEmails = 0;
    let invalidAuthorId = null;
    const datesFormatted = [];

    for (const id of ids) {
        try {
            const post = await fetchPostById(id);
            loaded++;

            const analysis = analyzePostText(post);
            if (analysis.emailValid) {
                validEmails++;
            } else if (invalidAuthorId === null) {
                invalidAuthorId = id;
            }

            const formattedDate = formatIsoDateOnly(post.createdAt);
            datesFormatted.push(formattedDate);

        } catch (error) {
            console.error(`خطأ في جلب المنشور ${id}:`, error);
        }
    }

    return { loaded, validEmails, invalidAuthorId, datesFormatted };
}
const final = await runTrendPulsePhase2()
console.log('final', final);