import ChessContainer from "./components/chessContainer";
import { ChessProvider } from "./context/chessContext";

export default function Home() {
  return (
    <ChessProvider>
      <div className="w-screen h-screen">
        <ChessContainer />
      </div>
    </ChessProvider>
  );
}
