

"use client";
import { useRef, useState } from 'react';

import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/8bit/card';
import HealthBar from '@/components/ui/8bit/health-bar';
import RetroMusicController from '@/components/RetroMusicController';
import RetroEntryScreen from '@/components/RetroEntryScreen';


export default function Home() {
  const [showEntry, setShowEntry] = useState(true);
  const musicRef = useRef<any>(null);

  const handleEnter = () => {
    setShowEntry(false);
    // Start music via controller
    if (musicRef.current && typeof musicRef.current.play === 'function') {
      musicRef.current.play();
    }
  };

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center px-4 py-12">
      <RetroEntryScreen show={showEntry} onEnter={handleEnter} />

      <Card className="max-w-5xl w-full retro bg-[#181818] border-foreground shadow-2xl center">
        <CardHeader>
          <CardTitle className="retro text-2xl text-center text-[#fff] mb-2">
            {/* <span className="block mb-2">HEXDEV</span> */}
                  <div className="font-mono whitespace-pre text-[0.2em] text-[#fff] sm:text-[0.4em] leading-[1.2] mb-5 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-1/2 after:transform after:-translate-x-1/2 after:w-4/5 after:h-[3px] after:bg-gradient-to-r after:from-[rgb(var(--lavender))] after:to-[rgb(var(--red))] after:rounded-sm">
{`
     #####    ##                                 ##### ##                         
  ######  /  #### /                           /#####  /##                         
 /#   /  /   ####/                          //    /  / ###                        
/    /  /    # #                           /     /  /   ###          ##           
    /  /     #                                  /  /     ###         ##           
   ## ##     #      /##   /##    ###           ## ##      ##    /##   ##    ###   
   ## ##     #     / ### / ###  #### /         ## ##      ##   / ###   ##    ###  
   ## ########    /   ###   ### /###/          ## ##      ##  /   ###  ##     ### 
   ## ##     #   ##    ###   ##/  ##           ## ##      ## ##    ### ##      ## 
   ## ##     ##  ########     /##              ## ##      ## ########  ##      ## 
   #  ##     ##  #######     / ###             #  ##      ## #######   ##      ## 
      /       ## ##         /   ###               /       /  ##        ##      ## 
  /##/        ## ####    / /     ###         /###/       /   ####    / ##      /  
 /  #####      ## ######/ /       ### /     /   ########/     ######/   ######/   
/     ##           ##### /         ##/     /       ####        #####     #####    
#                                          #                                      
 ##                                         ##  `}
      </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center gap-6">
            <div className="text-[#fff] retro text-center text-base mb-4">
              Welcome to my <span className="text-[#ff0048]">personal</span> dev portfolio!<br/>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col items-center mt-6">
          <span className="retro text-xs text-[#fff]">&copy; 2025 Hexdev.wtf</span>
        </CardFooter>
      </Card>

      {/* Retro Music Controller - bottom center */}
      <RetroMusicController ref={musicRef} src="/All Good Things Must End (GØD) 終焉 [t_F8UYpKDDE].mp3" title="All Good Things Must End (GØD) 終焉 [t_F8UYpKDDE]" />
    </main>
  );
}
