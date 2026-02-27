import React, { useState, useEffect, useRef } from 'react'
import "./HomepageComponent.css"

export default function HomepageComponent() {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [opacity, setOpacity] = useState(0);
  const videoUpperRef = useRef<HTMLDivElement>(null);
  const parallelImageRef = useRef<HTMLDivElement>(null);
  const imgURL = 'https://scontent-atl3-2.cdninstagram.com/v/t51.2885-15/472757347_17855188563364996_1511474987560770615_n.jpg?stp=dst-jpg_e35_p640x640_sh0.08_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6ImltYWdlX3VybGdlbi4xNDQweDE3ODkuc2RyLmY3NTc2MS5kZWZhdWx0X2ltYWdlIn0&_nc_ht=scontent-atl3-2.cdninstagram.com&_nc_cat=104&_nc_oc=Q6cZ2AEhSHaK38_Eb3pkuPAC7HQQXk8pb291VrcHHgN5v5eS246P0TXEpT7VRDy7iNZdnEk&_nc_ohc=r9tFgZTigVYQ7kNvgGxFTL7&_nc_gid=4d9ecf148eed406dbe470173c632f7d5&edm=APoiHPcBAAAA&ccb=7-5&ig_cache_key=MzU1MjUyNDM3OTI1MjIyNTY1OQ%3D%3D.3-ccb7-5&oh=00_AYAKL1pfLTATMMfRK-8qCWTKjUZck9IfjExSO32U0JDMXQ&oe=67C97F40&_nc_sid=22de04';

  const handleScroll = () => {
      const position = window.pageYOffset;
      setScrollPosition(position);
  };

  useEffect(() => {
    let initialHeightPercent = 0;
    if (scrollPosition === 1 && parallelImageRef.current?.offsetHeight !== undefined && videoUpperRef.current?.offsetHeight !== undefined) 
      initialHeightPercent = 1-((parallelImageRef.current.offsetHeight - (window.innerHeight - videoUpperRef.current?.offsetHeight-83) - scrollPosition)/parallelImageRef.current.offsetHeight);
    if (videoUpperRef.current?.offsetHeight) {
      if (scrollPosition < videoUpperRef.current.offsetHeight) {
        const newOpacity = 1-((videoUpperRef.current.offsetHeight - scrollPosition)/videoUpperRef.current.offsetHeight);
        setOpacity(newOpacity);
      }
    }
  }, [scrollPosition]);


  useEffect(() => {
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => {
          window.removeEventListener('scroll', handleScroll);
      };
  }, []);

  return (
    <div className='home'>
      <div className='video-container'>
        <video autoPlay muted loop className='video-setting' height='100%' width='100%' src='video.mov'>
        </video>
        <div className='video-upper-layer' ref={videoUpperRef} style={{opacity: opacity}}></div>
      </div>
      <div className='black-bg block'>
          <div className='text'>
            <h1>Plan your Big Day with</h1>
            <div>
              <img src='./logo-tree.jpeg' width='250em'></img>
              <img src='./logo-text.jpeg' height='250em' className='header-title'></img>
            </div>
          </div>
          <button style={{fontSize: '1.2em'}} className='btn'>Book your Appointment Today!!!</button>
      </div>
      <div className='black-bg block'>
        <img width='340em' height='430em' className='image-grid' alt='happy couple' src={imgURL} crossOrigin="anonymous"></img>
        <img width='340em' height='430em' className='image-grid' alt='happy couple' src={imgURL} crossOrigin="anonymous"></img>
        <img width='340em' height='430em' className='image-grid' alt='happy couple' src={imgURL} crossOrigin="anonymous"></img>
      </div>
      <div style={{height: '300px', backgroundColor: 'blueviolet'}}>
        <h1>I'm more content</h1>
      </div>
      <div style={{height: '300px', backgroundColor: 'greenyellow'}}>
        <h1>I'm so more content</h1>
      </div>
    </div>
  )
}
