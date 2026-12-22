'use client'

import { Plus, Trash2, X } from 'lucide-react'

export type ProductOptionGroup = {
  id: string
  title: string
  values: string[]
}

export function createEmptyOptionGroup(): ProductOptionGroup {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title: '',
    values: [''],
  }
}

export default function ProductOptionsEditor({
  value,
  onChange,
}: {
  value: ProductOptionGroup[]
  onChange: (groups: ProductOptionGroup[]) => void
}) {
  function addGroup() {
    onChange([...value, createEmptyOptionGroup()])
  }

  function removeGroup(groupId: string) {
    onChange(value.filter((g) => g.id !== groupId))
  }

  function updateTitle(groupId: string, title: string) {
    onChange(value.map((g) => (g.id === groupId ? { ...g, title } : g)))
  }

  function updateValue(groupId: string, index: number, nextValue: string) {
    onChange(
      value.map((g) =>
        g.id === groupId
          ? { ...g, values: g.values.map((v, i) => (i === index ? nextValue : v)) }
          : g
      )
    )
  }

  function addValue(groupId: string) {
    onChange(
      value.map((g) => (g.id === groupId ? { ...g, values: [...g.values, ''] } : g))
    )
  }

  function removeValue(groupId: string, index: number) {
    onChange(
      value.map((g) =>
        g.id === groupId
          ? { ...g, values: g.values.filter((_, i) => i !== index) }
          : g
      )
    )
  }

  return (
    <div className="space-y-3">
      <p className="text-[10px] text-stone-400 font-medium leading-relaxed">
        برای محصول گروه‌های گزینه تعریف کنید (مثلاً «رنگ» یا «سایز»). مشتری قبل از افزودن به سبد خرید باید از هر گروه یک گزینه انتخاب کند.
      </p>

      {value.length === 0 && (
        <div className="rounded-2xl border-2 border-dashed border-border-soft/70 bg-cream/30 py-6 text-center">
          <p className="text-[11px] font-bold text-stone-500 mb-1">
            هنوز گروه گزینه‌ای تعریف نشده است
          </p>
          <p className="text-[10px] text-stone-400 font-medium">
            اگر گزینه‌ای تعریف نکنید، مشتری بدون انتخاب اضافه‌تر خرید می‌کند
          </p>
        </div>
      )}

      {value.map((group, groupIndex) => (
        <div
          key={group.id}
          className="rounded-2xl bg-cream/40 border border-border-soft/60 p-3.5 sm:p-4 space-y-3"
        >
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-forest text-ivory text-[10px] font-black flex items-center justify-center flex-shrink-0">
              {(groupIndex + 1).toLocaleString('fa-IR')}
            </span>
            <input
              type="text"
              value={group.title}
              onChange={(e) => updateTitle(group.id, e.target.value)}
              placeholder="عنوان گروه؛ مثلاً رنگ"
              className="flex-1 min-w-0 h-10 px-3.5 bg-ivory-soft/80 rounded-xl text-xs outline-none placeholder:text-stone-300 text-stone-700 focus:ring-2 focus:ring-gold/25"
            />
            <button
              type="button"
              onClick={() => removeGroup(group.id)}
              className="w-9 h-9 rounded-xl bg-ivory-soft/70 hover:bg-plum-50 text-stone-400 hover:text-burgundy flex items-center justify-center transition-colors flex-shrink-0"
              title="حذف گروه"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="pr-9 space-y-2">
            <label className="block text-[10px] font-bold text-stone-500">
              گزینه‌ها
            </label>
            {group.values.map((optionValue, valueIndex) => (
              <div key={valueIndex} className="flex items-center gap-2">
                <input
                  type="text"
                  value={optionValue}
                  onChange={(e) => updateValue(group.id, valueIndex, e.target.value)}
                  placeholder={
                    groupIndex === 0 && valueIndex === 0
                      ? 'مثلاً قرمز'
                      : `گزینه ${(valueIndex + 1).toLocaleString('fa-IR')}`
                  }
                  className="flex-1 min-w-0 h-9 px-3 bg-ivory-soft/70 rounded-xl text-[11px] outline-none placeholder:text-stone-300 text-stone-700 focus:ring-2 focus:ring-gold/25"
                />
                <button
                  type="button"
                  onClick={() => removeValue(group.id, valueIndex)}
                  className="w-8 h-8 rounded-lg hover:bg-plum-50 text-stone-400 hover:text-burgundy flex items-center justify-center transition-colors flex-shrink-0"
                  title="حذف گزینه"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => addValue(group.id)}
              className="inline-flex items-center gap-1 text-[10px] font-bold text-forest hover:text-burgundy px-2.5 py-1.5 rounded-full hover:bg-emerald-50 transition-colors"
            >
              <Plus className="w-3 h-3" />
              افزودن گزینه
            </button>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addGroup}
        className="inline-flex items-center gap-1.5 min-h-10 px-4 rounded-full bg-cream/70 hover:bg-emerald-50 text-forest text-[11px] font-bold border border-dashed border-forest/30 transition-all active:scale-95"
      >
        <Plus className="w-3.5 h-3.5" />
        افزودن گروه گزینه
      </button>
    </div>
  )
}
