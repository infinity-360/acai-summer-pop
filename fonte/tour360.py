# Trata as fotos 360 (equirretangulares 2:1) de fonte/bruto/360/ e grava em public/img/tour/.
#
# uso (na raiz do projeto): python fonte/tour360.py
#
# 1. cor e luz: balanço de branco por "mundo cinza" nos meios-tons, CLAHE na luminância, um pouco de saturação;
# 2. tripé: projeta o pé da esfera (nadir) num plano visto de cima, apaga o disco do tripé/câmera por inpaint,
#    carimba um selo redondo da loja por cima (prática comum em tour 360) e devolve à esfera com borda suave;
# 3. placas de carro: borra os retângulos de PLACAS (LGPD).
# Precisa de opencv-python e numpy.
import cv2
import numpy as np
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
ENTRA = RAIZ / 'fonte' / 'bruto' / '360'
SAI = RAIZ / 'public' / 'img' / 'tour'

# retângulos (x, y, largura, altura) em pixels da foto original de 2000 × 1000
PLACAS = {'fachada': [(468, 625, 60, 22), (1325, 765, 145, 34)]}

N = 1200                 # lado do plano do nadir
R_PLANO = np.tan(np.radians(40))   # o plano cobre do nadir até 40° de abertura (latitude −50°)
R_TRIPE = np.tan(np.radians(19))   # disco apagado: tudo abaixo de −71° de latitude
R_SELO = np.tan(np.radians(14))


def cor(img):
    f = img.astype(np.float32)
    lum = f.mean(axis=2)
    meio = (lum > 40) & (lum < 220)
    medias = f[meio].mean(axis=0)
    f *= medias.mean() / medias            # mundo cinza só nos meios-tons
    f = np.clip(f, 0, 255).astype(np.uint8)
    lab = cv2.cvtColor(f, cv2.COLOR_BGR2LAB)
    l, a, b = cv2.split(lab)
    l = cv2.createCLAHE(clipLimit=1.6, tileGridSize=(8, 8)).apply(l)
    f = cv2.cvtColor(cv2.merge([l, a, b]), cv2.COLOR_LAB2BGR)
    hsv = cv2.cvtColor(f, cv2.COLOR_BGR2HSV).astype(np.float32)
    hsv[..., 1] = np.clip(hsv[..., 1] * 1.18, 0, 255)
    hsv[..., 2] = np.clip(255 * (hsv[..., 2] / 255) ** 0.92, 0, 255)  # levanta um pouco as sombras
    return cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2BGR)


def placas(img, nome):
    for x, y, w, h in PLACAS.get(nome, []):
        x0, y0 = max(x - 6, 0), max(y - 6, 0)
        roi = img[y0:y + h + 6, x0:x + w + 6]
        img[y0:y + h + 6, x0:x + w + 6] = cv2.GaussianBlur(roi, (0, 0), 9)
    return img


def selo(tam):
    # selo redondo: violeta, aro amarelo, "SUMMER POP" no meio (RGBA)
    s = np.zeros((tam, tam, 4), np.uint8)
    c = tam // 2
    cv2.circle(s, (c, c), c - 2, (230, 34, 122, 255), -1, cv2.LINE_AA)
    cv2.circle(s, (c, c), int(c * 0.86), (0, 220, 255, 255), max(4, tam // 40), cv2.LINE_AA)
    fonte = cv2.FONT_HERSHEY_DUPLEX
    for texto, dy, esc in (('ACAI', -0.30, 0.0042), ('SUMMER', 0.02, 0.0062), ('POP', 0.36, 0.0080)):
        e = tam * esc
        (tw, th), _ = cv2.getTextSize(texto, fonte, e, max(2, int(e * 2)))
        cv2.putText(s, texto, (c - tw // 2, int(c + dy * c + th / 2)), fonte, e, (255, 255, 255, 255),
                    max(2, int(e * 2)), cv2.LINE_AA)
    return s


def nadir(img):
    H, W = img.shape[:2]
    # plano → esfera: (x, y, −1)
    u = (np.arange(N) + 0.5) / N * 2 - 1
    x, y = np.meshgrid(u * R_PLANO, u * R_PLANO)
    lon = np.arctan2(y, x)
    lat = -np.arctan2(1, np.hypot(x, y))
    mx = ((lon + np.pi) / (2 * np.pi) * W) % W
    my = (np.pi / 2 - lat) / np.pi * H
    plano = cv2.remap(img, mx.astype(np.float32), my.astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_WRAP)

    r = np.hypot(x, y)
    mascara = (r < R_TRIPE).astype(np.uint8) * 255
    plano = cv2.inpaint(plano, mascara, 12, cv2.INPAINT_TELEA)
    plano = cv2.GaussianBlur(plano, (0, 0), 1.2) * (r < R_TRIPE)[..., None] + plano * (r >= R_TRIPE)[..., None]
    plano = plano.astype(np.uint8)

    # selo por cima do miolo
    lado = int(2 * R_SELO / (2 * R_PLANO) * N)
    s = selo(lado)
    a = s[..., 3:4] / 255.0
    o = N // 2 - lado // 2
    zona = plano[o:o + lado, o:o + lado].astype(np.float32)
    plano[o:o + lado, o:o + lado] = (s[..., :3] * a + zona * (1 - a)).astype(np.uint8)

    # esfera → plano, só nas linhas abaixo de −50°, com borda suave entre −50° e −56°
    linha0 = int(H * (90 + 50) / 180)
    ys, xs = np.mgrid[linha0:H, 0:W]
    lon = (xs + 0.5) / W * 2 * np.pi - np.pi
    lat = np.pi / 2 - (ys + 0.5) / H * np.pi
    rr = np.cos(lat) / -np.sin(lat)
    px = (rr * np.cos(lon) / R_PLANO + 1) / 2 * N - 0.5
    py = (rr * np.sin(lon) / R_PLANO + 1) / 2 * N - 0.5
    volta = cv2.remap(plano, px.astype(np.float32), py.astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    peso = np.clip((-np.degrees(lat) - 50) / 6, 0, 1)[..., None]
    img[linha0:] = (volta * peso + img[linha0:] * (1 - peso)).astype(np.uint8)
    return img


SAI.mkdir(parents=True, exist_ok=True)
for f in sorted(ENTRA.glob('*.jpg')):
    img = cv2.imdecode(np.fromfile(f, np.uint8), cv2.IMREAD_COLOR)  # imread falha com acento no caminho (Windows)
    assert img is not None and img.shape[1] == 2 * img.shape[0], f'{f.name}: precisa ser 2:1'
    img = nadir(placas(cor(img), f.stem))
    cv2.imencode('.jpg', img, [cv2.IMWRITE_JPEG_QUALITY, 88, cv2.IMWRITE_JPEG_PROGRESSIVE, 1])[1].tofile(SAI / f'{f.stem}.jpg')
    print('ok public/img/tour/' + f.stem + '.jpg')


# Fotos quadradas da comanda (manifesto): recortes em perspectiva das 360 já tratadas e de posts do Instagram.
# (cena, yaw em graus, pitch em graus, campo de visão em graus) → public/img/fotos/<nome>.webp
VISTAS = {
    'f-loja': ('fachada', 0, 2, 70),
    'f-balcao': ('balcao', -2, -22, 62),
    'f-mural': ('salao', -6, 12, 74),
    'f-mesas': ('salao', 120, -14, 70),
}
INSTA = {'f-complementos': ('ig06.jpg', (0, 170, 303, 473)), 'f-tigela': ('ig12.jpg', (100, 215, 400, 515))}


def vista(eq, yaw, pitch, fov, lado=900):
    H, W = eq.shape[:2]
    f = (lado / 2) / np.tan(np.radians(fov) / 2)
    u, v = np.meshgrid(np.arange(lado) - lado / 2 + 0.5, np.arange(lado) - lado / 2 + 0.5)
    d = np.stack([u, -v, np.full_like(u, f)], -1)           # x direita, y cima, z frente
    p, y = np.radians(pitch), np.radians(yaw)
    rx = np.array([[1, 0, 0], [0, np.cos(p), np.sin(p)], [0, -np.sin(p), np.cos(p)]])
    ry = np.array([[np.cos(y), 0, np.sin(y)], [0, 1, 0], [-np.sin(y), 0, np.cos(y)]])
    d = d @ rx.T @ ry.T
    lon = np.arctan2(d[..., 0], d[..., 2])
    lat = np.arctan2(d[..., 1], np.hypot(d[..., 0], d[..., 2]))
    mx = ((lon / (2 * np.pi) + 0.5) * W) % W
    my = (0.5 - lat / np.pi) * H
    return cv2.remap(eq, mx.astype(np.float32), my.astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_WRAP)


def grava_webp(img, destino, lado=720):
    img = cv2.resize(img, (lado, lado), interpolation=cv2.INTER_AREA if img.shape[0] > lado else cv2.INTER_CUBIC)
    cv2.imencode('.webp', img, [cv2.IMWRITE_WEBP_QUALITY, 84])[1].tofile(destino)
    print('ok', destino.relative_to(RAIZ))


FOTOS = RAIZ / 'public' / 'img' / 'fotos'
for nome, (cena, yaw, pitch, fov) in VISTAS.items():
    eq = cv2.imdecode(np.fromfile(SAI / f'{cena}.jpg', np.uint8), cv2.IMREAD_COLOR)
    grava_webp(vista(eq, yaw, pitch, fov), FOTOS / f'{nome}.webp')
for nome, (arq, (x0, y0, x1, y1)) in INSTA.items():
    img = cv2.imdecode(np.fromfile(RAIZ / 'fonte' / 'bruto' / 'instagram' / arq, np.uint8), cv2.IMREAD_COLOR)
    grava_webp(cor(img[y0:y1, x0:x1]), FOTOS / f'{nome}.webp')
