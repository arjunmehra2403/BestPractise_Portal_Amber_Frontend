
export default function Avatar({ name = '?', size = 'h-11 w-11' }) {
  return (
    <div
      className={`grid ${size} shrink-0 place-items-center rounded-full border border-white/20 bg-gradient-to-br from-[#2c3f6f] via-[#445fa0] to-[#526fb6] font-bold text-white shadow-sm shadow-[#445fa0]/20`}
    >
      {name[0]?.toUpperCase()}
    </div>
  );
}
