import './StateMessage.css';

export function LoadingState({ message = 'Loading…' }: { message?: string }) {
  return <div className="state-box loading">{message}</div>;
}

export function ErrorState({ message }: { message: string }) {
  return <div className="state-box error">{message}</div>;
}

export function EmptyState({ message }: { message: string }) {
  return <div className="state-box empty">{message}</div>;
}
