import { AnimatePresence, motion } from 'framer-motion';
import { Copy, Trash2, X } from 'lucide-react';
import type { Product } from '../data/products';

type Props = {
  items: Product[];
  onRemove: (id: string) => void;
  onClear: () => void;
  onCopy: () => void;
};

const panelClass = 'rounded-3xl border border-white/60 bg-white/75 p-4 shadow-soft backdrop-blur';

export function InquiryPanel({ items, onRemove, onClear, onCopy }: Props) {
  return (
    <>
      <div className="fixed right-4 top-24 z-40 hidden w-80 lg:block">
        <div className={panelClass}>
          <h3 className="text-lg font-semibold text-textDeep">询价清单 ({items.length})</h3>
          <PanelBody items={items} onRemove={onRemove} onClear={onClear} onCopy={onCopy} />
        </div>
      </div>
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden">
        <AnimatePresence>
          {items.length > 0 && (
            <motion.div
              initial={{ y: 120, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 120, opacity: 0 }}
              className="m-3"
            >
              <div className={panelClass}>
                <h3 className="text-base font-semibold text-textDeep">询价清单 ({items.length})</h3>
                <PanelBody items={items} onRemove={onRemove} onClear={onClear} onCopy={onCopy} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

function PanelBody({ items, onRemove, onClear, onCopy }: Props) {
  return (
    <div>
      <div className="mt-3 max-h-56 space-y-2 overflow-auto pr-1">
        {items.length === 0 ? (
          <p className="text-sm text-slate-500">暂无产品，点击“加入询价清单”开始收集需求。</p>
        ) : (
          items.map((item, idx) => (
            <div key={item.id} className="flex items-center justify-between rounded-xl bg-white/80 px-3 py-2 text-sm">
              <p className="line-clamp-1">{idx + 1}. {item.name}</p>
              <button onClick={() => onRemove(item.id)} className="p-1 text-slate-500 hover:text-rose-500" aria-label="删除">
                <X size={14} />
              </button>
            </div>
          ))
        )}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
        <button onClick={onCopy} className="btn-soft flex items-center justify-center gap-1"><Copy size={14} /> 复制询价</button>
        <button onClick={onClear} className="btn-soft flex items-center justify-center gap-1"><Trash2 size={14} /> 清空</button>
      </div>
    </div>
  );
}
