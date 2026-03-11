import { Observable, tap } from 'rxjs';

export function logComTimestamp<T>(label: string = 'LOG') {
  return (source: Observable<T>) => source.pipe(
    tap(value => {
      const horaExata = new Date().toISOString().split('T')[1]!.replace('Z', '');
      console.log(`[${label}] ${horaExata}`, value);
    })
  );
}