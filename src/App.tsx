import {useEffect, useState} from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Socials from './components/Socials';
import CustomCursor from './components/CustomCursor';
import CustomScrollbar from "./components/CustomScrollbar.tsx";
import ScrollProgress from "./components/ScrollProgress.tsx";
import ThreeBackground from './components/ThreeBackground';
import GradualBlur from "./components/GradualBlur.tsx";
import ThemeToggler from "./components/ThemeToggler.tsx";
import ShutterSplash from "./components/ShutterSplash.tsx";
import useIsMobile from "./useIsMobile.ts";

function App() {
    const [isDark, setIsDark] = useState(true);
    const [canRender, setCanRender] = useState(true);
    const { isMobile } = useIsMobile();

    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);

    return (
        <div className="relative min-h-screen transition-colors">
            {!isMobile && <ShutterSplash color={'#2ee0ff'} duration={.8} stagger={0.1} columns={5} onComplete={() => setCanRender(true)}/>}
            {canRender && <>
                <ScrollProgress/>
                <CustomCursor/>
                <CustomScrollbar/>
                <ThreeBackground isDark={isDark}/>
                <Navbar isDark={isDark}/>

                <main className="relative">
                    <Hero isDark={isDark}/>
                    {/*<Projects/>*/}
                    <Skills/>
                    <Socials/>

                    <GradualBlur
                        target="page"
                        position="bottom"
                        height="8rem"
                        strength={1.4}
                        divCount={5}
                        curve="bezier"
                        exponential
                        opacity={1}
                    />
                </main>

                {/* Theme Toggle */}
                <ThemeToggler isDark={isDark} onClick={() => setIsDark(!isDark)} bottomPos={"right"}/>
            </>
            }
        </div>
    )
}

export default App;
