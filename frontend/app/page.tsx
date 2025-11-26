import Player from '../components/Player';
export default function Home() {
  return (
    <div>
      <h1>Welcome to Music-n-Me</h1>
      <p>Demo track player (replace with your tracks)</p>
      <Player src="/sample.mp3" trackId={1} />
    </div>
  );
}
