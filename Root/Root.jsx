import { Outlet } from 'react-router';
import { Navbar } from '../src/Pages/Navbar';
import { Footer } from '../src/Pages/Footer';
import circle from '../Images/Ellipse 5.png'

const Root = () => {
    return (
        <div className=' relative'>
            <img src={circle} className='absolute left-[-80px] sm:left-[-120px] md:left-[-200px] top-8 sm:top-12 md:top-0' alt="" />
            <img src={circle} className='absolute left-[-60px] sm:left-[-90px] md:left-[-150px] top-0 sm:top-[-30px] md:top-[-70px]' alt="" />
            <img src={circle} className='absolute left-[-30px] sm:left-[-60px] md:left-[-90px] top-16 sm:top-20 md:top-0' alt="" />
            <Navbar className='z-40'/>
            <Outlet className="z-10 " />
            <Footer/>
        </div>
    );
};

export default Root;
