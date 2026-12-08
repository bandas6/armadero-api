import { SiteSetting } from '../models/catalog.model.js';
import { env } from './env.js';

const VALID = /^\d{10,15}$/;

export type WhatsappSource = 'panel' | 'env' | 'none';

/**
 * Numero de WhatsApp efectivo del negocio. Prioridad: SiteSetting.whatsappNumber (lo
 * edita el panel) > env.WHATSAPP_NUMBER > null. Formato internacional sin el signo +.
 */
export async function resolveWhatsapp(): Promise<{ number: string | null; source: WhatsappSource }> {
  const doc = await SiteSetting.findOne({ key: 'main' }).select('whatsappNumber').lean();
  const fromPanel = doc?.whatsappNumber?.trim();
  if (fromPanel && VALID.test(fromPanel)) return { number: fromPanel, source: 'panel' };
  if (env.WHATSAPP_NUMBER && VALID.test(env.WHATSAPP_NUMBER)) {
    return { number: env.WHATSAPP_NUMBER, source: 'env' };
  }
  return { number: null, source: 'none' };
}

/** 573162542637 -> "+57 316 254 2637"; otros formatos, con + y tal cual. */
export function displayWhatsapp(number: string): string {
  const co = /^57(\d{3})(\d{3})(\d{4})$/.exec(number);
  return co ? `+57 ${co[1]} ${co[2]} ${co[3]}` : `+${number}`;
}

export function isValidWhatsapp(number: string | null | undefined): number is string {
  return Boolean(number && VALID.test(number));
}

export async function resolveWhatsappNumber(): Promise<string | null> {
  return (await resolveWhatsapp()).number;
}
