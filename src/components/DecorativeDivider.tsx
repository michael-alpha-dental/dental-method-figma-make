export function DecorativeDivider() {
  return (
    <div className="flex items-center justify-center gap-4 my-12">
      <div className="flex items-center gap-2">
        <div className="w-px h-12 bg-gradient-to-b from-transparent via-[#D4AF7A] to-transparent"></div>
        <div className="w-2 h-2 bg-[#D4AF7A] rotate-45"></div>
        <div className="w-px h-12 bg-gradient-to-b from-[#D4AF7A] via-transparent to-transparent"></div>
      </div>
    </div>
  );
}