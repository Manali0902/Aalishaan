import { MenuOpenRounded, MenuRounded } from '@mui/icons-material';
import { useEffect, useState } from 'react'
import './HeaderComponent.css';

export default function HeaderComponent() {

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isDrawerMode, setIsDrawerMode] = useState(false);
  const [width, setWidth] = useState(window.outerWidth);
  
  useEffect(() => {
    if (width < 750) {
      setIsDrawerMode(true);
    } else {
      setIsDrawerMode(false);
      setIsDrawerOpen(false);
    }
  }, [width]);

  const handleWidth = () => {
    setWidth(window.outerWidth);
  }

  window.onresize = handleWidth;

  const openDrawer = () => {
    setIsDrawerOpen(prev => !prev);
  }

const [scrollPosition, setScrollPosition] = useState(0);
const handleScroll = () => {
    const position = window.pageYOffset;
    setScrollPosition(position);
};

useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
        window.removeEventListener('scroll', handleScroll);
    };
}, []);

  return (
    <>
      <div className='top-block'>
          <div className='left-block'>
            <img src='./logo-tree.jpeg' width='50em'></img>
            <img src='./logo-text.jpeg' height='50em' className='header-title'></img>
          </div>
          <div className='right-block'>
            {isDrawerMode ? (
              <div className="drawer-btn" onClick={openDrawer}>
                {isDrawerOpen ? <MenuOpenRounded htmlColor='#f7c66c'/> : <MenuRounded htmlColor='#f7c66c'/>}
              </div>
            ) : (
              <>
                <div className='header-options text'>ABOUT US</div>
                <div className='header-options text'>SERVICES</div>
                <button className='header-btn btn'>BOOK AN APPOINTMENT</button>
              </>
            )} 
          </div>
      </div>
      {isDrawerMode && isDrawerOpen && (
        <div className='drawer-mode'>
          <div className='drawer-options text'>About us</div>
          <div className='drawer-options text'>Services</div>
          <div className='drawer-options text'>Book an Appointment</div>
        </div>
      )}
    </>
  )
}
