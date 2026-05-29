import {useEffect, useRef, useState} from "react";

export default function Game() {
    const playerspeed = 6;
    const palyersize = 20;
    const mapheight = 2000;
    const mapwidht = 2000;
    const screenheight = 600;
    const screenwidht = 800;




    const [playerpos, setplayerpos] = useState({x: mapwidht / 2, y: mapheight / 2})


    const keysPressed = useRef({});


    useEffect(() => {
        let animationFrameId;

        const Gameloop = () => {


            setplayerpos((prev) => {
                let newx = prev.x;
                let newy = prev.y;

                if (keysPressed.current["ArrowUp"] || keysPressed.current["w"]) newy -= playerspeed;
                if (keysPressed.current["ArrowDown"] || keysPressed.current["s"]) newy += playerspeed;
                if (keysPressed.current["ArrowRight"] || keysPressed.current["d"]) newx += playerspeed;
                if (keysPressed.current["ArrowLeft"] || keysPressed.current["a"]) newx -= playerspeed;

                newx = Math.max(0, newx);
                newy = Math.max(0, newy);

                newx = Math.min(mapwidht - palyersize, newx);
                newy = Math.min(mapheight - palyersize, newy);

                return {x: newx, y: newy}
            });

            animationFrameId = requestAnimationFrame(Gameloop);
        };

        animationFrameId = requestAnimationFrame(Gameloop);
        return () => cancelAnimationFrame(animationFrameId);

    }, []);


    useEffect(() => {
        const handleKeyDown = (e) => {
            keysPressed.current[e.key] = true;
        };
        const handleKeyUp = (e) => {
            keysPressed.current[e.key] = false;
        };

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("keyup", handleKeyUp);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("keyup", handleKeyUp);
        };
    }, []);


    const mapofsetx = screenwidht / 2 - playerpos.x;
    const mapofsety = screenheight / 2 - playerpos.y;




    return (
        <>
            <div className="screen">
                <div className="map"
                     style={{
                         width: `${mapwidht}px`,
                         height: `${mapheight}px`,
                         transform: `translate(${mapofsetx}px, ${mapofsety}px)`,
                     }}>
                    <div className="object">
                        
                    </div>
                </div>

                <div className="player"></div>
            </div>
        </>
    )
}
