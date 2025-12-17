import { useUserStore } from '../../state/user.store';
import { useBootstrap } from './useBootstrap';

interface BootstrapGateProps {
  children: React.ReactNode;
}

/**
 * Component care verifică starea user-ului (bootstrap)
 * Nu face redirect automat - lasă guard-urile să decidă
 */
export function BootstrapGate({ children }: BootstrapGateProps) {
  const { isLoading } = useBootstrap();
  const { isReady } = useUserStore();

  // Așteptăm să se termine bootstrap-ul
  if (!isReady || isLoading) {
    return (
      <div className="app-shell">
        <div className="loading-state">
          <div className="loading-logo">FiiVazut</div>
          <div className="loading-orbit">
            <div className="loading-orbit-ring" />
            <div className="loading-orbit-ring loading-orbit-ring-inner" />
            <div className="loading-core" />
          </div>
          <div className="loading-text">Pregătim platforma...</div>
          <div className="loading-subtitle">
            Verificăm profilul tău ca să-ți arătăm experiența corectă.
          </div>
        </div>
      </div>
    );
  }

  // După ce bootstrap-ul este gata, lasă să treacă
  return <>{children}</>;
}

