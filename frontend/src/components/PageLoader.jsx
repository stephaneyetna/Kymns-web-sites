import React from "react";

export default function PageLoader() {
  return (
    <div className="page-loader">
      <div className="page-loader__inner">
        <div className="page-loader__spinner" />
        <div className="page-loader__text">Chargement…</div>
      </div>
    </div>
  );
}
