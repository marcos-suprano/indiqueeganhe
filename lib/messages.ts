const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://seusite.com.br";

export function referrerMessage(referrerName: string, friend1Name: string, friend2Name: string) {
  return `Oi, ${referrerName}! 🎉\nSua indicação de ${friend1Name} e ${friend2Name} foi registrada com sucesso.\nSeu presente de desconto já está garantido, aproveite!`;
}

export function friendMessage(friendName: string, referrerName: string) {
  return `Oi, ${friendName}! ${referrerName} te indicou e liberou um presente especial pra você. 🎁\nAcesse o link, cadastre-se e indique também para desbloquear o seu:\n${SITE_URL}`;
}
