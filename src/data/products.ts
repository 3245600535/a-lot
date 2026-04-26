export type Product = {
  id: string;
  name: string;
  category: 'PVC桌垫/软玻璃桌垫' | '餐桌保护垫/茶几垫' | '家纺用品' | '电商热销款/批发定制';
  tags: string[];
  highlight: string;
  scenario: string;
  specs: string;
  customizable: boolean;
  image: string;
};

export const categories = ['全部', 'PVC桌垫/软玻璃桌垫', '餐桌保护垫/茶几垫', '家纺用品', '电商热销款/批发定制'] as const;

export const tagOptions = ['热销款', '支持定制', '家用', '商用', '防水防油', '电商供货', '家纺'] as const;

const gradient = (from: string, to: string) =>
  `linear-gradient(135deg, ${from} 0%, ${to} 100%)`;

export const products: Product[] = [
  { id: 'P001', name: '透明 PVC 软玻璃桌垫', category: 'PVC桌垫/软玻璃桌垫', tags: ['热销款', '支持定制', '家用', '商用', '防水防油'], highlight: '高透耐磨，保留原桌面纹理。', scenario: '家庭餐桌 / 办公会议桌', specs: '1.5mm / 2mm / 3mm，多规格可选', customizable: true, image: gradient('#dce6f3', '#f8f5ef') },
  { id: 'P002', name: '磨砂防滑餐桌垫', category: 'PVC桌垫/软玻璃桌垫', tags: ['热销款', '家用', '防水防油'], highlight: '细腻磨砂触感，视觉更柔和。', scenario: '家庭餐桌 / 民宿', specs: '常规 80×140cm，可裁切', customizable: true, image: gradient('#e6ecef', '#f4ede6') },
  { id: 'P003', name: '防水防油茶几垫', category: '餐桌保护垫/茶几垫', tags: ['家用', '防水防油'], highlight: '油污一擦即净，提升客厅质感。', scenario: '客厅茶几 / 边几', specs: '圆角可选，厚度 1.5-2mm', customizable: true, image: gradient('#dfe7ef', '#efefef') },
  { id: 'P004', name: '办公桌保护垫', category: '餐桌保护垫/茶几垫', tags: ['商用', '支持定制'], highlight: '耐刮抗压，适配大尺寸工位。', scenario: '办公桌 / 前台接待台', specs: '120×60cm / 140×70cm', customizable: true, image: gradient('#d4deea', '#ebe1d5') },
  { id: 'P005', name: '儿童学习桌防污垫', category: '餐桌保护垫/茶几垫', tags: ['家用', '防水防油'], highlight: '防涂鸦涂料渗透，易清洁。', scenario: '儿童书桌 / 学习区', specs: '环保材质，无异味', customizable: true, image: gradient('#f0f2f9', '#e8efe3') },
  { id: 'P006', name: '餐饮门店耐磨桌垫', category: '电商热销款/批发定制', tags: ['商用', '电商供货', '防水防油'], highlight: '高频使用场景耐磨抗污。', scenario: '餐饮门店 / 连锁门店', specs: '支持 LOGO 压印与定制裁切', customizable: true, image: gradient('#d8e3ec', '#efe5dc') },
  { id: 'P007', name: '简约纯色床品四件套', category: '家纺用品', tags: ['家纺', '家用'], highlight: '低饱和色系，百搭轻奢家居。', scenario: '卧室 / 民宿软装', specs: '1.5m / 1.8m 床型', customizable: false, image: gradient('#dce0e8', '#f0ece7') },
  { id: 'P008', name: '北欧风抱枕套', category: '家纺用品', tags: ['家纺', '家用'], highlight: '细腻肌理，提升空间层次。', scenario: '沙发 / 飘窗', specs: '45×45cm / 50×50cm', customizable: true, image: gradient('#e3e8ef', '#ece3d8') },
  { id: 'P009', name: '沙发防尘盖布', category: '家纺用品', tags: ['家纺', '家用', '电商供货'], highlight: '防尘耐磨，四季可用。', scenario: '客厅沙发 / 样板间', specs: '单人 / 双人 / 三人位', customizable: true, image: gradient('#e2e8ea', '#f6eee3') },
  { id: 'P010', name: '家用地垫', category: '家纺用品', tags: ['家纺', '家用', '热销款'], highlight: '吸水防滑，触感柔软。', scenario: '玄关 / 厨卫', specs: '40×60cm / 50×80cm', customizable: false, image: gradient('#d9e4ec', '#efe7dc') },
  { id: 'P011', name: '电商热销桌垫组合', category: '电商热销款/批发定制', tags: ['热销款', '电商供货', '商用'], highlight: '适合直播、图文详情套装组合。', scenario: '电商店铺 / 内容电商', specs: '组合包 3 款厚度', customizable: true, image: gradient('#dbe2ef', '#f4f0e8') },
  { id: 'P012', name: '定制尺寸桌面保护垫', category: '电商热销款/批发定制', tags: ['支持定制', '商用', '家用'], highlight: '按图定制，异形裁切支持。', scenario: '全场景桌面保护', specs: '支持图纸定制与批量供货', customizable: true, image: gradient('#d6e1ee', '#efe8de') }
];
