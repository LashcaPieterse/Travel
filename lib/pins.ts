import { seedPins } from '@/data/pins';
import { Pin } from './types';

let cachedPins: Pin[] = seedPins;

export async function listPins(): Promise<Pin[]> {
  // future: replace with DB query or cache layer
  return cachedPins;
}

export async function addPin(pin: Pin): Promise<void> {
  cachedPins = [...cachedPins, pin];
}

export async function updatePin(updated: Pin): Promise<void> {
  cachedPins = cachedPins.map((pin) => (pin.id === updated.id ? updated : pin));
}

export async function deletePin(pinId: string): Promise<void> {
  cachedPins = cachedPins.filter((pin) => pin.id !== pinId);
}
