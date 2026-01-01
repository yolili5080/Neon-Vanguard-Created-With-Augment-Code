import { GameEngine } from "@/components/game/GameEngine";
import { Helmet } from "react-helmet";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Neon Vanguard - Procedural FPS | Augment Code</title>
        <meta name="description" content="Immersive 3D cyberpunk FPS shooter game. Fight waves of robotic enemies in a neon-lit arena. Built with Three.js and React." />
      </Helmet>
      <GameEngine />
    </>
  );
};

export default Index;
