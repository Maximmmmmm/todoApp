type Props = {
	checked: boolean;
	onChange: () => void;
	id: string;
};

const CustomCheckbox = ({ checked, onChange, id }: Props) => {
	return (
		<label htmlFor={id} className="relative inline-flex items-center cursor-pointer">
			<input
				type="checkbox"
				id={id}
				checked={checked}
				onChange={onChange}
				className="sr-only"
			/>
			<div
				className={`w-5 h-5 border-2 border-black rounded-sm flex items-center justify-center transition-transform duration-200`}
			>
				<svg
					className={`w-4 h-4 text-black transform transition-transform duration-200 ${checked ? "scale-100" : "scale-0"
						}`}
					fill="none"
					stroke="currentColor"
					strokeWidth="3"
					viewBox="0 0 24 24"
				>
					<path d="M5 13l4 4L19 7" />
				</svg>
			</div>
		</label>
	);
};

export default CustomCheckbox;
