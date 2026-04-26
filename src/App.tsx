import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  BadgeCheck,
  Boxes,
  Building2,
  House,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Store,
  SwatchBook,
  Truck,
  WandSparkles
} from 'lucide-react';
import { categories, products, tagOptions, type Product } from './data/products';
import { InquiryPanel } from './components/InquiryPanel';
import { SectionTitle } from './components/SectionTitle';

const navItems = ['首页', '产品系列', '定制尺寸', '场景方案', '品牌优势', '关于我们', '联系我们'];

function App() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>('全部');
  const [activeTag, setActiveTag] = useState<string>('全部');
  const [query, setQuery] = useState('');
  const [inquiryList, setInquiryList] = useState<Product[]>([]);
  const [toast, setToast] = useState('');
  const [faqOpen, setFaqOpen] = useState(0);
  const [length, setLength] = useState(120);
  const [width, setWidth] = useState(60);
  const [thickness, setThickness] = useState('2mm');
  const [qty, setQty] = useState(10);

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const byCategory = activeCategory === '全部' || item.category === activeCategory;
      const byTag = activeTag === '全部' || item.tags.includes(activeTag);
      const byQuery = item.name.toLowerCase().includes(query.toLowerCase());
      return byCategory && byTag && byQuery;
    });
  }, [activeCategory, activeTag, query]);

  const addToInquiry = (product: Product) => {
    setInquiryList((prev) => (prev.some((p) => p.id === product.id) ? prev : [...prev, product]));
    showToast('已加入询价清单');
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 1600);
  };

  const copyInquiry = async () => {
    const list = inquiryList.map((item, idx) => `${idx + 1}. 产品名称：${item.name}`).join('\n');
    const text = `您好，我想咨询嘉岚家居以下产品：\n${list}\n请帮我报价，需求尺寸/数量/用途如下：\n\n- 使用场景：\n- 尺寸：\n- 数量：\n- 是否需要定制：`;
    await navigator.clipboard.writeText(text);
    showToast('复制成功，可直接粘贴到微信');
  };

  const areaPerSheet = (length * width) / 10000;
  const totalArea = areaPerSheet * qty;

  return (
    <div className="min-h-screen bg-cream text-textDeep">
      <header className="sticky top-0 z-50 border-b border-white/40 bg-white/65 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">JIALAN HOME</p>
            <h1 className="font-semibold">嘉岚家居</h1>
          </div>
          <nav className="hidden gap-5 text-sm text-slate-700 lg:flex">
            {navItems.map((item) => <a href="#" key={item} className="hover:text-textDeep">{item}</a>)}
          </nav>
          <a href="#contact" className="btn-soft text-sm">获取报价</a>
        </div>
      </header>

      <section className="relative overflow-hidden px-4 pb-20 pt-16 md:px-8 md:pt-20">
        <div className="hero-gradient" />
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/60 px-4 py-2 text-xs font-medium">高质感 PVC 桌垫与家纺用品供应商</p>
            <h2 className="text-3xl font-semibold leading-tight md:text-5xl">让日常桌面与居家空间，<br />更干净、更耐用、更有质感</h2>
            <p className="mt-5 max-w-2xl text-slate-600 md:text-lg">嘉岚家居专注 PVC 桌垫、软玻璃桌垫、防水桌布与精选家纺用品，为家庭、办公、餐饮和电商场景提供高颜值实用解决方案。</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#products" className="btn-primary">查看产品系列</a>
              <a href="#calculator" className="btn-soft">获取定制报价</a>
            </div>
          </motion.div>
          <motion.div className="grid gap-4" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}>
            {[products[0], products[2], products[6]].map((item, idx) => (
              <motion.article key={item.id} whileHover={{ y: -6 }} className="glass-card p-4" animate={{ y: [0, -5, 0] }} transition={{ duration: 6, delay: idx * 0.3, repeat: Infinity }}>
                <div style={{ background: item.image }} className="h-24 rounded-2xl" />
                <h3 className="mt-3 font-medium">{item.name}</h3>
                <p className="text-sm text-slate-600">{item.highlight}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} className="mt-10 flex justify-center text-slate-500">
          <ArrowDown size={20} />
        </motion.div>
      </section>

      <main className="mx-auto max-w-7xl space-y-20 px-4 pb-20 md:px-8">
        <section id="products">
          <SectionTitle title="产品系列" subtitle="支持分类筛选、标签筛选与搜索，适配移动端快速操作。" />
          <div className="mb-4 grid gap-3 md:grid-cols-3">
            <div className="rounded-2xl bg-white p-3 shadow-soft md:col-span-2">
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button key={category} onClick={() => setActiveCategory(category)} className={`rounded-full px-3 py-2 text-sm ${activeCategory === category ? 'bg-textDeep text-white' : 'bg-slate-100 text-slate-700'}`}>
                    {category}
                  </button>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {['全部', ...tagOptions].map((tag) => (
                  <button key={tag} onClick={() => setActiveTag(tag)} className={`rounded-full px-3 py-1 text-xs ${activeTag === tag ? 'bg-fogBlue text-white' : 'bg-slate-100 text-slate-600'}`}>
                    {tag}
                  </button>
                ))}
              </div>
            </div>
            <label className="flex items-center gap-2 rounded-2xl bg-white px-3 shadow-soft">
              <Search size={16} className="text-slate-400" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="搜索产品名称" className="w-full bg-transparent py-3 text-sm outline-none" />
            </label>
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={`${activeCategory}-${activeTag}-${query}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((item) => (
                <motion.article key={item.id} whileHover={{ y: -6 }} className="overflow-hidden rounded-3xl border border-white/60 bg-white p-4 shadow-soft">
                  <div style={{ background: item.image }} className="h-40 rounded-2xl" />
                  <p className="mt-3 text-xs text-slate-500">{item.category}</p>
                  <h3 className="mt-1 text-lg font-semibold">{item.name}</h3>
                  <p className="mt-1 text-sm text-slate-600">{item.highlight}</p>
                  <p className="mt-2 text-xs text-slate-500">适用：{item.scenario}</p>
                  <p className="text-xs text-slate-500">规格：{item.specs}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.tags.map((tag) => <span key={tag} className="rounded-full bg-slate-100 px-2 py-1 text-xs">{tag}</span>)}
                  </div>
                  <button onClick={() => addToInquiry(item)} className="btn-primary mt-4 w-full">加入询价清单</button>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </section>

        <section id="calculator">
          <SectionTitle title="定制尺寸计算器" subtitle="最终价格以客服报价为准，计算结果仅用于沟通尺寸。" />
          <div className="grid gap-4 rounded-3xl bg-white p-6 shadow-soft md:grid-cols-2">
            <div className="grid gap-3 sm:grid-cols-2">
              <InputField label="长度 cm" value={length} setValue={setLength} />
              <InputField label="宽度 cm" value={width} setValue={setWidth} />
              <label className="space-y-1 text-sm">
                <span>厚度</span>
                <select className="w-full rounded-xl border p-2" value={thickness} onChange={(e) => setThickness(e.target.value)}>
                  <option>1.5mm</option><option>2mm</option><option>3mm</option>
                </select>
              </label>
              <InputField label="数量" value={qty} setValue={setQty} />
            </div>
            <div className="rounded-2xl bg-mist p-4">
              <p>单片面积：<strong>{areaPerSheet.toFixed(2)} ㎡</strong></p>
              <p className="mt-2">总面积：<strong>{totalArea.toFixed(2)} ㎡</strong></p>
              <p className="mt-2 text-sm text-slate-600">厚度建议：当前选择 {thickness}，适合 {thickness === '1.5mm' ? '轻量家用' : thickness === '2mm' ? '家用与办公通用' : '高频商用'} 场景。</p>
            </div>
          </div>
        </section>

        <section>
          <SectionTitle title="场景方案" subtitle="从家庭到商业展示，嘉岚家居提供可落地选品建议。" />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {scenes.map((scene) => (
              <article key={scene.title} className="rounded-3xl bg-white p-5 shadow-soft">
                <scene.icon className="text-fogBlue" />
                <h3 className="mt-3 font-semibold">{scene.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{scene.desc}</p>
                <p className="mt-2 text-xs text-slate-500">推荐产品：{scene.product}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle title="品牌优势" />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {advantages.map((adv) => (
              <article key={adv.title} className="glass-card p-5">
                <adv.icon className="text-wood" />
                <h3 className="mt-3 font-semibold">{adv.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{adv.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="rounded-3xl bg-white p-6 shadow-soft">
          <SectionTitle title="关于我们" />
          <p className="leading-8 text-slate-700">邢台市嘉岚网络科技有限公司关注家居用品与电商零售场景，围绕 PVC 桌垫、桌面保护用品和精选家纺产品，提供兼具实用性与视觉质感的产品方案。我们希望用更简洁、更耐用、更易搭配的居家用品，提升日常生活与商业展示中的空间品质。</p>
        </section>

        <section id="contact" className="rounded-3xl bg-white p-6 shadow-soft">
          <SectionTitle title="联系我们" />
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2 text-sm leading-7">
              <p><Building2 size={14} className="mr-2 inline" />公司名称：邢台市嘉岚网络科技有限公司</p>
              <p><Sparkles size={14} className="mr-2 inline" />品牌名称：嘉岚家居 JIALAN HOME</p>
              <p><Phone size={14} className="mr-2 inline" />电话：待填写</p>
              <p>邮箱：待填写</p>
              <p>地址：河北省邢台市，详细地址待填写</p>
              <p>合作方向：零售、电商供货、批发、定制、内容电商选品</p>
            </div>
            <div className="flex h-52 items-center justify-center rounded-2xl border border-dashed text-slate-500">微信二维码占位区域</div>
          </div>
        </section>

        <section>
          <SectionTitle title="FAQ" />
          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <article key={faq.q} className="overflow-hidden rounded-2xl bg-white shadow-soft">
                <button onClick={() => setFaqOpen(faqOpen === idx ? -1 : idx)} className="flex w-full items-center justify-between px-4 py-3 text-left font-medium">
                  {faq.q}
                  <span>{faqOpen === idx ? '−' : '+'}</span>
                </button>
                <AnimatePresence>
                  {faqOpen === idx && (
                    <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="px-4 pb-4 text-sm text-slate-600">
                      {faq.a}
                    </motion.p>
                  )}
                </AnimatePresence>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white px-4 py-10 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          <div>
            <h4 className="font-semibold">嘉岚家居 JIALAN HOME</h4>
            <p className="mt-2 text-sm text-slate-600">邢台市嘉岚网络科技有限公司</p>
          </div>
          <div className="text-sm text-slate-600">
            <p>产品分类：PVC桌垫 / 餐桌保护垫 / 家纺用品 / 批发定制</p>
            <p className="mt-1">联系方式：电话待填写 / 邮箱待填写</p>
            <p className="mt-1">隐私政策：本网站不会在线收集敏感个人信息，您主动通过微信、电话或邮箱联系时，相关信息仅用于业务沟通、报价和售后。</p>
          </div>
          <p className="text-sm text-slate-500 md:text-right">© {new Date().getFullYear()} 嘉岚家居 JIALAN HOME. All Rights Reserved.</p>
        </div>
      </footer>

      <InquiryPanel
        items={inquiryList}
        onRemove={(id) => setInquiryList((prev) => prev.filter((item) => item.id !== id))}
        onClear={() => setInquiryList([])}
        onCopy={copyInquiry}
      />

      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-textDeep px-4 py-2 text-sm text-white">
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function InputField({ label, value, setValue }: { label: string; value: number; setValue: (v: number) => void }) {
  return (
    <label className="space-y-1 text-sm">
      <span>{label}</span>
      <input
        type="number"
        min={1}
        value={value}
        onChange={(e) => setValue(Number(e.target.value || 0))}
        className="w-full rounded-xl border p-2"
      />
    </label>
  );
}

const scenes = [
  { icon: House, title: '家庭餐桌保护', desc: '防烫防刮，保留原木或岩板桌面质感。', product: '透明 PVC 软玻璃桌垫' },
  { icon: Building2, title: '办公书桌保护', desc: '提升办公桌整洁度，保护表面长期使用。', product: '办公桌保护垫' },
  { icon: SwatchBook, title: '儿童学习桌防污', desc: '防彩笔油渍，擦拭便捷。', product: '儿童学习桌防污垫' },
  { icon: Sparkles, title: '茶几与边几保护', desc: '防水防油，客厅轻松打理。', product: '防水防油茶几垫' },
  { icon: Store, title: '餐饮门店耐磨使用', desc: '高频清洁无压力，适配批量门店。', product: '餐饮门店耐磨桌垫' },
  { icon: Truck, title: '电商批发与内容展示', desc: '适合直播电商选品与批量供货。', product: '电商热销桌垫组合' }
];

const advantages = [
  { icon: Boxes, title: '多场景适用', desc: '覆盖家庭、办公、餐饮、内容电商等多类使用环境。' },
  { icon: WandSparkles, title: '支持尺寸定制', desc: '支持常规与异形桌面裁切，匹配实际需求。' },
  { icon: ShieldCheck, title: '防水防油易清洁', desc: '日常油污与水渍轻松擦拭，降低清洁成本。' },
  { icon: BadgeCheck, title: '适合电商与批发供货', desc: '支持电商热销款组合与长期上新供货。' }
];

const faqs = [
  { q: 'PVC 桌垫可以定制尺寸吗？', a: '支持定制，您可提供长宽尺寸或图纸进行沟通。' },
  { q: '桌垫是否防水防油？', a: '是，PVC 桌垫具备防水防油特性，适合高频清洁场景。' },
  { q: '适合电商批发吗？', a: '支持电商供货和批发合作，可按需求配置组合款。' },
  { q: '如何获取报价？', a: '请将询价清单复制后通过微信、电话或邮箱发送给我们。' },
  { q: '是否支持不同厚度？', a: '支持 1.5mm、2mm、3mm 等常见厚度。' },
  { q: '家纺用品是否可以长期更新上架？', a: '可以，支持按季节和电商趋势持续更新。' },
  { q: '网站上的价格为什么没有直接展示？', a: '因尺寸、厚度与数量差异较大，采用询价方式可提供更准确方案。' }
];

export default App;
