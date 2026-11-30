import { render } from '@testing-library/react';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { Icono, iconosDisponibles } from '../components/ui/Icono';

// Íconos que existen en la carpeta (la fuente de verdad).
const enCarpeta = readdirSync(join(process.cwd(), 'src/assets/icons/claro')).map((f) => f.replace('.svg', ''));

describe('Icono', () => {
  it('encuentra todos los íconos de la carpeta src/assets/icons/claro', () => {
    // Si Icono.jsx cambia de carpeta y su ruta queda mal, esta lista sale vacía.
    expect(iconosDisponibles.length).toBe(enCarpeta.length);
    expect([...iconosDisponibles].sort()).toEqual([...enCarpeta].sort());
  });

  it('dibuja la versión clara y la oscura con una imagen real', () => {
    const { container } = render(<Icono nombre="horario" />);
    const imgs = container.querySelectorAll('img');
    expect(imgs).toHaveLength(2);
    imgs.forEach((img) => expect(img.getAttribute('src')).toBeTruthy());
  });

  it('usa el ícono de respaldo si no existe la variante pedida', () => {
    const { container } = render(<Icono nombre="no-existe" respaldo="horario" />);
    expect(container.querySelector('img').getAttribute('src')).toBeTruthy();
  });
});
