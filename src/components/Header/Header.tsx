import { NavLink } from 'react-router';

const Header = () => {
	return (
		<header className='p-3 flex justify-center'>
			<div className='inline-flex gap-10 pl-8 pr-8 pt-2 pb-2 bg-gray-400 rounded-full'>
				<NavLink className="text-lg" to={"/"}>My Tasks</NavLink>
				<NavLink className="text-lg" to={"/shared"}>Shared Tasks</NavLink>
			</div>
		</header>
	);
};

export default Header;