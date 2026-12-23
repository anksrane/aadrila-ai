export default function InputField({ label, register, error, type = "text", onInput }) {
  return (
    <div>
      <input
        type={type}
        placeholder={label}
        onInput={onInput} 
        className={`w-full border rounded-lg px-4 py-3 font-manrope text-[16px] focus:outline-none focus:ring-1 ${
          error
            ? "border-red-700 focus:ring-red-400"
            : "focus: ring-primary"
        }`}
        {...register}
      />
      {error && (
        <p className="text-red-700 font-semibold font-manrope text-xs mt-1 px-1">{error.message}</p>
      )}
    </div>
  );
}
