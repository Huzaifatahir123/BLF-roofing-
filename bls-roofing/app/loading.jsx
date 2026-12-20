export default function Loading() {
  return (
    <div className="fixed left-0 top-0 z-[9999] h-[3px] w-full overflow-hidden">
      <div className="h-full w-1/3 animate-[loading_1s_ease-in-out_infinite] bg-secondary" />
    </div>
  );
}