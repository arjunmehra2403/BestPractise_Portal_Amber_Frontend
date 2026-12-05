export default function Avatar({ name = '?', size = 'h-11 w-11' }) {
  return (
    <div className={`grid ${size} shrink-0 place-items-center rounded-full text-white bg-gradient-to-br from-emerald-600 to-teal-500 font-bold`}>
      {name[0]?.toUpperCase()}
    </div>
  );
}
