import React, { Suspense } from "react";
const Board = React.lazy(() => import("../../components/Board"));
const HomePage = () => {
  return (
    <Suspense
      fallback={<p className="grid min-h-[100dvh] place-items-center" role="status">Cargando mapa…</p>}
    >
      <Board />
    </Suspense>
  );
};

export default HomePage;
