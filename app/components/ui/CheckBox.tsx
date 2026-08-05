function CheckBox({ label }: { label: string }) {
  return (
    <label className="flex cursor-pointer items-center">
      <input type="checkbox" aria-label={label} className="peer sr-only" />

      <span
        className="
          flex h-[16px] w-[16px] items-center justify-center
          rounded-[4px] border border-muted bg-white
          peer-checked:border-black
          peer-checked:bg-black
          peer-checked:after:content-['✓']
          peer-checked:after:text-[11px]
          peer-checked:after:font-bold
          peer-checked:after:text-white
        "
      />
    </label>
  );
}
export default CheckBox;