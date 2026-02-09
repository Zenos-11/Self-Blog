// Sample articles data
const articles = [
    {
        id: 1,
        title: "深入理解 JavaScript 异步编程",
        excerpt: "从 Event Loop 到 async/await，全面解析 JavaScript 异步编程的演进历程与最佳实践。探讨微任务、宏任务的区别，以及如何避免回调地狱。",
        content: `
            <p>JavaScript 的异步编程是其最核心也最复杂的特性之一。从最初的回调函数，到 Promise，再到 async/await 语法糖，JavaScript 的异步处理方式不断演进，让代码变得更加清晰和易维护。</p>

            <h2>Event Loop 机制</h2>
            <p>JavaScript 是单线程语言，但它通过事件循环（Event Loop）实现了非阻塞的异步操作。理解 Event Loop 是掌握异步编程的基础。</p>

            <h3>宏任务与微任务</h2>
            <p>任务队列分为宏任务队列和微任务队列：</p>
            <ul>
                <li><strong>宏任务</strong>：setTimeout、setInterval、I/O、UI 渲染</li>
                <li><strong>微任务</strong>：Promise.then、MutationObserver</li>
            </ul>

            <p>执行顺序：同步代码 → 微任务队列 → 宏任务队列</p>

            <h2>Promise 的使用</h2>
            <p>Promise 是 ES6 引入的异步编程解决方案，它表示一个异步操作的最终完成或失败。</p>

            <pre><code>const fetchData = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve('Data fetched successfully!');
        }, 1000);
    });
};

fetchData()
    .then(data => console.log(data))
    .catch(error => console.error(error));</code></pre>

            <h2>async/await 语法糖</h2>
            <p>ES2017 引入了 async/await，让异步代码看起来像同步代码，大大提高了可读性。</p>

            <pre><code>async function getData() {
    try {
        const data = await fetchData();
        console.log(data);
    } catch (error) {
        console.error(error);
    }
}</code></pre>

            <h2>最佳实践</h2>
            <ul>
                <li>始终使用 async/await 而不是 .then() 链式调用</li>
                <li>合理使用 Promise.all() 并行处理独立的异步操作</li>
                <li>注意错误处理，避免未捕获的 Promise 拒绝</li>
                <li>理解事务处理，避免竞态条件</li>
            </ul>

            <p>掌握异步编程不仅能让你写出更高效的代码，还能帮助你理解 JavaScript 运行时的核心机制。</p>
        `,
        tag: "tech",
        tagName: "技术",
        date: "2025-01-15",
        views: 1234
    },
    {
        id: 2,
        title: "读《代码大全》有感",
        excerpt: "Steve McConnell 的经典之作《代码大全》被誉为编程界的百科全书。这本书不仅教会我如何写代码，更重要的是教会我如何思考。",
        content: `
            <p>最近重读了《代码大全》，这本出版于 2004 年的经典著作，至今仍然是程序员必读书目之首。不同于其他专注于特定技术或语言的书籍，它关注的是软件构建的根本原则和最佳实践。</p>

            <h2>代码的本质</h2>
            <p>书中提出了一个核心观点：**代码是写给人看的，只是顺便能够运行**。这个观点彻底改变了我的编程理念。我开始关注代码的可读性，而不是仅仅关注它是否能工作。</p>

            <h2>防御性编程</h2>
            <p>书中关于防御性编程的讨论让我印象深刻。好的代码应该能够优雅地处理错误情况，而不是假设一切都会按预期进行。</p>

            <pre><code>// 不要这样
function processUser(user) {
    return user.name.toUpperCase();
}

// 应该这样
function processUser(user) {
    if (!user || !user.name) {
        throw new Error('Invalid user object');
    }
    return user.name.toUpperCase();
}</code></pre>

            <h2>重构的艺术</h2>
            <p>代码不是写一次就完成的艺术品。它需要不断打磨、重构，才能保持清晰和可维护。书中的"伪代码编程过程"方法，让我学会了先设计后编码的工作流程。</p>

            <h2>管理的智慧</h2>
            <p>即使你不是管理者，这本书中的管理智慧也能帮助你更好地理解项目决策，与团队协作，以及个人成长。</p>

            <h2>结语</h2>
            <p>《代码大全》不是一本可以快速翻完的书。它值得你反复阅读，每次都能有新的收获。如果你还没读过，强烈推荐把它列为下一本要读的技术书籍。</p>
        `,
        tag: "reading",
        tagName: "读书",
        date: "2025-01-10",
        views: 892
    },
    {
        id: 3,
        title: "关于效率与专注的思考",
        excerpt: "在这个信息爆炸的时代，保持专注变得越来越困难。我尝试了许多方法来提高效率，最终发现最有效的往往是那些最简单的东西。",
        content: `
            <p>过去一年，我一直在思考效率的问题。为什么有些人看似轻松就能完成大量工作，而有些人整天忙碌却收效甚微？经过大量的实践和反思，我总结出了一些心得。</p>

            <h2>深度工作 vs 浅层工作</h2>
            <p>卡尔·纽波特在《深度工作》中提出的概念深深触动了我。深度工作是指在没有干扰的专注状态下进行的职业活动，能够创造新价值，提升技能。</p>

            <p>而我们的日常充斥着浅层工作：回复邮件、参加会议、刷社交媒体。这些活动看似忙碌，实则产出有限。</p>

            <h2>我的专注策略</h2>
            <p>经过实践，我总结出了一套适合自己的专注策略：</p>

            <h3>1. 时间分块</h3>
            <p>将一天划分为不同的时间块，每个时间块专注于单一任务。我的做法是：</p>
            <ul>
                <li>上午 9-12 点：深度工作时间，关闭所有通知</li>
                <li>下午 2-4 点：协作时间，处理会议和沟通</li>
                <li>下午 4-6 点：浅层工作时间，处理邮件和杂事</li>
            </ul>

            <h3>2. 番茄工作法</h3>
            <p>25 分钟专注 + 5 分钟休息。这个经典方法之所以有效，是因为它降低了开始的心理门槛，同时提供了规律的休息节奏。</p>

            <h3>3. 数字极简主义</h3>
            <p>我删除了手机上大部分社交媒体应用，关闭了所有非必要通知。只在固定时间查看邮件和消息。这大大减少了分心源。</p>

            <h2>效率工具的陷阱</h2>
            <p>我尝试过无数效率工具：Todoist、Notion、Obsidian、各种番茄钟应用... 最终发现，**最好的工具是你真正会用的那个**。</p>

            <p>过多的工具本身就会分散注意力。现在我只用简单的纸笔和少数几个核心应用。</p>

            <h2>休息也是生产力</h2>
            <p>过去的我认为休息是浪费时间。现在我明白了，高质量的休息是高效工作的前提。</p>

            <ul>
                <li>规律的运动（我每周跑步 3 次）</li>
                <li>充足的睡眠（7-8 小时）</li>
                <li>定期的冥想</li>
                <li>周末完全远离工作</li>
            </ul>

            <h2>结语</h2>
            <p>效率不是做更多的事情，而是做正确的事情。在信息过载的时代，能够保持专注是一种稀缺的竞争力。希望这些经验对你有所帮助。</p>
        `,
        tag: "life",
        tagName: "人生",
        date: "2025-01-08",
        views: 654
    },
    {
        id: 4,
        title: "Rust 所有权系统深度解析",
        excerpt: "Rust 的所有权系统是其最独特也最令人困惑的特性。本文通过大量实例，深入探讨借用、生命周期等核心概念。",
        content: `
            <p>Rust 是一门系统级编程语言，它通过独特的所有权系统实现了内存安全，而不需要垃圾回收器。这个系统是 Rust 最具挑战性但也最强大的特性。</p>

            <h2>所有权规则</h2>
            <p>Rust 的所有权系统基于三条核心规则：</p>
            <ol>
                <li>每个值都有一个所有者</li>
                <li>值在同一时间只能有一个所有者</li>
                <li>当所有者离开作用域，值被丢弃</li>
            </ol>

            <pre><code>let s1 = String::from("hello");
let s2 = s1; // s1 被移动，不再有效
// println!("{}", s1); // 编译错误！

let s3 = s2.clone(); // 深拷贝，两者都有效
println!("{}", s2);
println!("{}", s3);</code></pre>

            <h2>借用与引用</h2>
            <p>借用让你在不获取所有权的情况下访问值。借用分为不可变借用和可变借用：</p>

            <pre><code>fn main() {
    let s = String::from("hello");

    let len = calculate_length(&s); // 不可变借用
    println!("Length of '{}' is {}", s, len);

    let mut s = String::from("hello");
    append_world(&mut s); // 可变借用
    println!("{}", s);
}

fn calculate_length(s: &String) -> usize {
    s.len()
} // s 离开作用域，但因为没有所有权，所以不会丢弃

fn append_world(s: &mut String) {
    s.push_str(", world!");
}</code></pre>

            <h2>借用规则</h2>
            <ul>
                <li>同一时间，可以有多个不可变引用</li>
                <li>或者只能有一个可变引用</li>
                <li>引用必须始终有效</li>
            </ul>

            <h2>生命周期</h2>
            <p>生命周期确保引用始终有效。大多数情况下，生命周期是隐式推断的，但在某些复杂情况下需要显式标注：</p>

            <pre><code>fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() {
        x
    } else {
        y
    }
}</code></pre>

            <h2>为什么值得学习？</h2>
            <ul>
                <li>编译时保证内存安全，消除了整类bug</li>
                <li>无需垃圾回收，性能可预测</li>
                <li> fearless concurrency（无畏并发）</li>
                <li>培养精确的资源管理思维</li>
            </ul>

            <p>虽然学习曲线陡峭，但掌握 Rust 的所有权系统会让你成为更好的程序员。</p>
        `,
        tag: "tech",
        tagName: "技术",
        date: "2025-01-05",
        views: 1567
    },
    {
        id: 5,
        title: "React 18 并发特性实战指南",
        excerpt: "React 18 引入的并发特性是一个重大更新。本文通过实际案例，展示如何使用 useTransition、useDeferredValue 等 API。",
        content: `
            <p>React 18 最大的亮点是引入了并发渲染（Concurrent Rendering）。这是一次架构级别的升级，为 React 带来了更好的性能和用户体验。</p>

            <h2>什么是并发渲染？</h2>
            <p>传统 React 是同步渲染的：一旦开始渲染，就不能中断，直到完成。并发渲染允许 React 准备多个版本的 UI，根据优先级选择显示哪个。</p>

            <h2>Automatic Batching</h2>
            <p>React 18 会自动批处理更多的状态更新，减少不必要的重渲染：</p>

            <pre><code>// React 17 之前，两次 render
function handleClick() {
    setCount(c => c + 1);
    setFlag(f => !f);
}

// React 18，自动批处理为一次 render
function handleClick() {
    setCount(c => c + 1);
    setFlag(f => !f);
}</code></pre>

            <h2>Transitions</h2>
            <p>useTransition 让你可以标记某些更新为"低优先级"，React 会先处理高优先级更新：</p>

            <pre><code>import { useState, useTransition } from 'react';

function SearchComponent() {
    const [input, setInput] = useState('');
    const [list, setList] = useState([]);
    const [isPending, startTransition] = useTransition();

    const handleChange = (e) => {
        const value = e.target.value;

        // 紧急更新：立即更新输入框
        setInput(value);

        // 非紧急更新：延迟渲染搜索结果
        startTransition(() => {
            setList(filterList(value));
        });
    };

    return (
        <div>
            <input value={input} onChange={handleChange} />
            {isPending ? <Spinner /> : <ResultList items={list} />}
        </div>
    );
}</code></pre>

            <h2>Suspense 改进</h2>
            <p>React 18 的 Suspense 现在支持服务端渲染，并且可以配合 Transitions 实现更流畅的加载体验：</p>

            <pre><code><Suspense fallback={<Skeleton />}>
    <LazyComponent />
</Suspense></code></pre>

            <h2>最佳实践</h2>
            <ul>
                <li>使用 Transitions 处理搜索、过滤等可能卡顿的操作</li>
                <li>配合 Suspense 实现优雅的加载状态</li>
                <li>利用 useDeferredValue 延迟昂贵的计算</li>
                <li>使用 useId 生成稳定的 ID（服务端渲染友好）</li>
            </ul>

            <h2>结语</h2>
            <p>React 18 的并发特性为构建高性能应用提供了强大工具。合理使用这些 API，可以显著提升用户体验。</p>
        `,
        tag: "tutorial",
        tagName: "教程",
        date: "2025-01-01",
        views: 2103
    },
    {
        id: 6,
        title: "《三体》中的科学与哲学",
        excerpt: "刘慈欣的《三体》不仅是科幻小说，更是一部关于文明、宇宙法则的深刻思考。从智子到二向箔，每个概念都值得深思。",
        content: `
            <p>重读《三体》系列，依然被其宏大的宇宙观和深刻的思想震撼。这部作品之所以伟大，不仅在于其想象力的瑰丽，更在于它提出的关于文明、生存、宇宙法则的深刻问题。</p>

            <h2>费米悖论与黑暗森林</h2>
            <p>《三体》最核心的设定是"黑暗森林法则"，这是对费米悖论的一个精彩回答：</p>

            <blockquote>宇宙就是一座黑暗森林，每个文明都是带枪的猎人，像幽灵般潜行于林间，轻轻拨开挡路的树枝，竭力不让脚步发出一点儿声音，连呼吸都必须小心翼翼：他必须小心，因为林中到处都有与他一样潜行的猎人，如果他发现了别的生命，能做的只有一件事：开枪消灭之。</blockquote>

            <p>这个理论虽然冷酷，但有其内在逻辑。它解释了为什么我们至今没有发现外星文明：因为暴露即毁灭。</p>

            <h2>技术爆炸与猜疑链</h2>
            <p>书中两个重要概念：</p>

            <ul>
                <li><strong>技术爆炸</strong>：文明的进步不是线性的，而是可能在短时间内爆发式增长。这意味着弱小的文明可能很快变得强大。</li>
                <li><strong>猜疑链</strong>：两个文明无法判断对方是善意还是恶意，也无法判断对方是否认为自己是善意的...这个猜疑链无限延伸。</li>
            </ul>

            <h2>降维打击</h2>
            <p>"二向箔"将三维空间跌落到二维，这个想象不仅震撼，更包含着深刻的哲学意味：</p>

            <p>高级文明对低级文明的打击，可能就像我们踩死一只蚂蚁。不是出于仇恨，只是因为你在路上，仅此而已。这种宇宙尺度的冷漠，比任何恶意都更让人战栗。</p>

            <h2>云天明的三个童话</h2>
            <p>第三部《死神永生》中，云天明通过三个童话传递了关键信息。这种将战略意图包裹在故事中的方式，体现了东方文化的智慧。</p>

            <h2>科学与人性的边界</h2>
            <p>《三体》中，叶文洁、罗辑、程心代表了不同的人性选择：</p>

            <ul>
                <li>叶文洁：对人类绝望，呼唤外星文明拯救</li>
                <li>罗辑：认清黑暗森林，成为守护者</li>
                <li>程心：坚持人性与道德，但差点导致人类灭亡</li>
            </ul>

            <p>这引发了深刻的问题：在极端环境下，应该坚持人性的底线，还是为了生存不择手段？</p>

            <h2>结语</h2>
            <p>《三体》不仅是一部科幻小说，更是一面镜子，让我们审视人类的处境。当仰望星空时，我们既感到渺小，也为成为宇宙中思考的存在而骄傲。</p>

            <p>也许，这才是科幻文学的终极意义：让我们以更宏大的视角思考存在本身。</p>
        `,
        tag: "reading",
        tagName: "读书",
        date: "2024-12-28",
        views: 1876
    },
    {
        id: 7,
        title: "设计模式在前端开发中的应用",
        excerpt: "设计模式不是后端专利。本文探讨如何将经典设计模式应用于前端开发，以及 React/Vue 中的模式实践。",
        content: `
            <p>设计模式是软件工程中的最佳实践总结。虽然前端开发有其特殊性，但很多经典设计模式同样适用。本文探讨几种在前端开发中常用的设计模式。</p>

            <h2>观察者模式</h2>
            <p>这是前端最常用的模式之一。React、Vue 等框架的状态管理都基于此模式：</p>

            <pre><code>// 简单的观察者实现
class Observable {
    constructor() {
        this.observers = [];
    }

    subscribe(fn) {
        this.observers.push(fn);
    }

    notify(data) {
        this.observers.forEach(fn => fn(data));
    }
}

const store = new Observable();
store.subscribe(data => console.log('Observer 1:', data));
store.subscribe(data => console.log('Observer 2:', data));
store.notify('Hello');</code></pre>

            <h2>单例模式</h2>
            <p>确保一个类只有一个实例。在前端中常用于全局状态管理：</p>

            <pre><code>class Store {
    static instance;

    constructor() {
        if (Store.instance) {
            return Store.instance;
        }
        this.state = {};
        Store.instance = this;
    }
}

const store1 = new Store();
const store2 = new Store();
console.log(store1 === store2); // true</code></pre>

            <h2>工厂模式</h2>
            <p>根据输入创建不同类型的对象，在组件系统中很有用：</p>

            <pre><code>function createComponent(type) {
    const components = {
        button: () => <Button />,
        input: () => <Input />,
        select: () => <Select />
    };
    return components[type]();
}</code></pre>

            <h2>高阶组件（HOC）模式</h2>
            <p>React 中的经典模式，虽然现在更多使用 Hooks，但 HOC 仍有其价值：</p>

            <pre><code>function withLoading(WrappedComponent) {
    return function(props) {
        if (props.loading) {
            return <Spinner />;
        }
        return <WrappedComponent {...props} />;
    };
}</code></pre>

            <h2>自定义 Hook 模式</h2>
            <p>React Hooks 引入后，逻辑复用有了更好的方式：</p>

            <pre><code>function useFetch(url) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch(url)
            .then(res => res.json())
            .then(setData)
            .catch(setError)
            .finally(() => setLoading(false));
    }, [url]);

    return { data, loading, error };
}</code></pre>

            <h2>组合模式</h2>
            <p>前端组件天然适合组合模式：</p>

            <pre><code><Card>
    <Card.Header>
        <Heading>Title</Heading>
    </Card.Header>
    <Card.Body>
        Content here
    </Card.Body>
    <Card.Footer>
        <Button>Action</Button>
    </Card.Footer>
</Card></code></pre>

            <h2>策略模式</h2>
            <p>在表单验证、主题切换等场景很有用：</p>

            <pre><code>const validators = {
    email: (value) => /^[^@]+@[^@]+$/.test(value),
    phone: (value) => /^\\d{11}$/.test(value),
};

function validate(type, value) {
    return validators[type](value);
}</code></pre>

            <h2>总结</h2>
            <ul>
                <li>不要为了模式而模式，根据实际需求选择</li>
                <li>框架本身已经实现了很多模式，先了解框架的设计</li>
                <li>前端模式更注重组件化和声明式</li>
                <li>保持简单，过度设计是技术债务的来源</li>
            </ul>
        `,
        tag: "tech",
        tagName: "技术",
        date: "2024-12-25",
        views: 1432
    },
    {
        id: 8,
        title: "三十岁，重新定义成功",
        excerpt: "三十岁是一个分水岭。我开始思考：什么是真正的成功？是社会认可的成就，还是内心的平静与满足？",
        content: `
            <p>三十岁生日那天，我失眠了。这不是第一次失眠，但这是第一次因为思考"成功"这个词而失眠。</p>

            <h2>外界的标尺</h2>
            <p>从小到大，我们被灌输了一套成功的标准：</p>

            <ul>
                <li>上好大学 → 找好工作 → 赚高薪 → 买房买车 → 结婚生子</li>
                <li>成为某个领域的专家</li>
                <li>获得社会认可的头衔和奖项</li>
            </ul>

            <p>这些标尺本身没有错。但问题是：它们是<strong>我的</strong>标尺吗？还是社会强加给我的？</p>

            <h2>一场对话的启示</h2>
            <p>去年，我和一位大学老师聊天。他五十岁，学术成就斐然，但他说：</p>

            <blockquote>我一直在追逐别人的认可。发表文章、拿项目、评职称...但当我终于获得这些时，我发现内心还是空虚。我开始想，我真正想要的是什么？</blockquote>

            <p>这句话击中了我。我发现自己也在重复同样的循环：达成目标 → 短暂满足 → 新的焦虑 → 继续追逐。</p>

            <h2>重新定义</h2>
            <p>经过一年的思考，我对成功有了新的定义：</p>

            <h3>1. 内心的平静</h3>
            <p>真正的成功是能够接受自己，包括自己的不完美。不再因为与他人比较而焦虑，不再因为外界的评价而动摇。</p>

            <h3>2. 持续的成长</h3>
            <p>成功不是终点，而是一种状态。每天都比昨天进步一点点，无论是在知识、技能还是心智上。</p>

            <h3>3. 有意义的关系</h3>
            <p>哈佛大学的一项长达 75 年的研究表明，决定人生幸福感的不是财富或成就，而是<strong>良好的人际关系</strong>。</p>

            <h3>4. 创造价值</h3>
            <p>不是被认可的价值，而是真正帮助到他人的价值。哪怕只是让一个人因为你的存在而生活得更美好一点。</p>

            <h3>5. 保留好奇心</h3>
            <p>永远保持对世界的好奇，愿意学习新事物，愿意改变自己的观点。这比任何成就都更重要。</p>

            <h2>我的改变</h2>
            <p>基于这个新的理解，我做出了一些改变：</p>

            <ul>
                <li>减少社交媒体使用，停止比较</li>
                <li>每周花时间陪伴家人和朋友</li>
                <li>坚持学习，但不再为了功利目的</li>
                <li>开始写作，记录思考和成长</li>
                <li>接受自己可能永远"普通"的事实</li>
            </ul>

            <h2>结语</h2>
            <p>成功不是一个固定的目标，而是一个动态的过程。它是你定义的，不是社会定义的。</p>

            <p>三十岁，我终于明白：最成功的活法，是按照自己的方式度过一生。</p>

            <p>如果你也在思考这个问题，希望我的分享能给你一些启发。记住，你的成功，由你自己定义。</p>
        `,
        tag: "thinking",
        tagName: "思考",
        date: "2024-12-20",
        views: 2341
    }
];

// Tag translations
const tagTranslations = {
    tech: "技术",
    reading: "读书",
    life: "人生",
    thinking: "思考",
    tutorial: "教程"
};
