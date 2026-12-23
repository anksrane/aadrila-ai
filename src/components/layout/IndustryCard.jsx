export default function IndustryCard({
  icon,
  title,
  text,
  className = "",
  ...props
}) {
  return (
    <div
      {...props}
      className={`bg-white max-w-[300px] lg:max-w-[320px] min-h-[320px] h-fit rounded-[20px] shadow-md hover:shadow-lg transition p-[15px] lg:p-[24px] flex items-center text-center ${className}`}
    >
      <div className="flex flex-col items-center text-center">
        <img src={icon} alt={title} className="h-12 w-12" />

        <h3 className="mt-4 text-[18px] md:text-[24px] font-semibold font-raleway text-[var(--color-text-dark)]">
          {title}
        </h3>

        <p className="mt-2 text-[14px] md:text-[16px] text-[var(--color-text-grey)] font-medium font-manrope">
          {text}
        </p>
      </div>
    </div>
  );
}