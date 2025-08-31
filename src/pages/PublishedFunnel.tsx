import { useState } from "react";
import { useParams } from "react-router-dom";
import FunnelPreview from "./FunnelPreview";

const PublishedFunnel = () => {
  const { slug } = useParams();
  
  // Em um app real, você buscaria os dados do funil pelo slug
  // Por enquanto, vamos renderizar o mesmo componente de preview
  
  return <FunnelPreview />;
};

export default PublishedFunnel;