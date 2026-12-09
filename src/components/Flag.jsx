import { useState } from "react";
import { flagUrl } from "../lib/currency";

const FlagImage = ({ code }) => {
  const [failed, setFailed] = useState(false);
  const url = flagUrl(code);

  if (!url || failed) {
    return (
      <span className="flag flag-fallback" aria-hidden="true">
        {code.slice(0, 2)}
      </span>
    );
  }

  return <img className="flag" src={url} alt="" onError={() => setFailed(true)} />;
};

// key reinicia el estado de error al cambiar de moneda
const Flag = ({ code }) => <FlagImage key={code} code={code} />;

export default Flag;
