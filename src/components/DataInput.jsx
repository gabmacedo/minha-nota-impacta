export default function DataInput({ label, placeholder, onChange }) {
  return (
    <div className="flex flex-col w-full">
      <label htmlFor="" className="text-gray-800 font-bold mb-1">
        {label}
      </label>
      <input
        type="text"
        className="border border-gray-400 rounded-xl px-4 py-3 h-14 outline-none text-sm placeholder:text-gray-400 placeholder:italic focus:border-blue-500 transition w-full"
        placeholder={placeholder}
        onChange={onChange}
      />
    </div>
  )
}
