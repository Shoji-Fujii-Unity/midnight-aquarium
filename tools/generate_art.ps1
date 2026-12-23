$ErrorActionPreference = 'Stop'

$code = @'
using System;
using System.IO;
using System.Drawing;
using System.Drawing.Imaging;
using System.Drawing.Drawing2D;

public static class ArtGen {
    static Random MakeRng(int seed) { return new Random(seed); }

    static Color C(int a, int r, int g, int b) {
        return Color.FromArgb(
            Math.Max(0, Math.Min(255, a)),
            Math.Max(0, Math.Min(255, r)),
            Math.Max(0, Math.Min(255, g)),
            Math.Max(0, Math.Min(255, b)));
    }
    static Color C(int r, int g, int b) { return C(255, r, g, b); }

    static Graphics InitG(Bitmap bmp) {
        var g = Graphics.FromImage(bmp);
        g.SmoothingMode = SmoothingMode.AntiAlias;
        g.InterpolationMode = InterpolationMode.HighQualityBicubic;
        g.PixelOffsetMode = PixelOffsetMode.HighQuality;
        g.CompositingQuality = CompositingQuality.HighQuality;
        return g;
    }

    static void FillMultiGrad(Graphics g, Rectangle rect, float angle, Color[] colors, float[] pos) {
        using (var br = new LinearGradientBrush(rect, colors[0], colors[colors.Length - 1], angle)) {
            var cb = new ColorBlend();
            cb.Colors = colors;
            cb.Positions = pos;
            br.InterpolationColors = cb;
            g.FillRectangle(br, rect);
        }
    }

    static void SoftGlow(Graphics g, float cx, float cy, float rx, float ry, Color centerCol) {
        if (rx < 2 || ry < 2) return;
        using (var path = new GraphicsPath()) {
            path.AddEllipse(cx - rx, cy - ry, rx * 2, ry * 2);
            using (var pgb = new PathGradientBrush(path)) {
                pgb.CenterPoint = new PointF(cx, cy);
                pgb.CenterColor = centerCol;
                pgb.SurroundColors = new Color[] { Color.FromArgb(0, centerCol.R, centerCol.G, centerCol.B) };
                pgb.FocusScales = new PointF(0.12f, 0.12f);
                g.FillPath(pgb, path);
            }
        }
    }

    static void LightRay(Graphics g, float topX, float topW, float botX, float botW, float h, Color col) {
        PointF[] pts = new PointF[] {
            new PointF(topX - topW * 0.5f, -10),
            new PointF(topX + topW * 0.5f, -10),
            new PointF(botX + botW * 0.5f, h),
            new PointF(botX - botW * 0.5f, h)
        };
        using (var br = new LinearGradientBrush(new PointF(0, -10), new PointF(0, h), col, Color.FromArgb(0, col.R, col.G, col.B))) {
            g.FillPolygon(br, pts);
        }
    }

    static void DrawStars(Graphics g, int seed, int count, int maxY, int alphaMax) {
        var r = MakeRng(seed);
        for (int i = 0; i < count; i++) {
            float x = (float)(r.NextDouble() * 1280);
            float y = (float)(r.NextDouble() * maxY);
            float sz = (float)(0.8 + r.NextDouble() * 2.2);
            int a = r.Next(50, alphaMax);
            if (r.NextDouble() < 0.14) SoftGlow(g, x, y, sz * 5f, sz * 5f, C(a / 2, 160, 235, 255));
            using (var br = new SolidBrush(C(a, 235, 248, 255))) {
                g.FillEllipse(br, x - sz * 0.5f, y - sz * 0.5f, sz, sz);
            }
        }
    }

    static void DrawBubbles(Graphics g, int seed, int count, float minX, float maxX, float minY, float maxY, Color tint) {
        var r = MakeRng(seed);
        for (int i = 0; i < count; i++) {
            float x = minX + (float)r.NextDouble() * (maxX - minX);
            float y = minY + (float)r.NextDouble() * (maxY - minY);
            float rad = 1.5f + (float)(Math.Pow(r.NextDouble(), 2.2) * 11.0);
            int a = r.Next(35, 140);
            using (var pen = new Pen(C(a, tint.R, tint.G, tint.B), Math.Max(1f, rad * 0.16f))) {
                g.DrawEllipse(pen, x - rad, y - rad, rad * 2, rad * 2);
            }
            using (var hi = new SolidBrush(C(Math.Min(220, a + 50), 255, 255, 255))) {
                g.FillEllipse(hi, x - rad * 0.55f, y - rad * 0.55f, Math.Max(1.2f, rad * 0.45f), Math.Max(1.2f, rad * 0.45f));
            }
        }
    }

    static void DrawFishSchool(Graphics g, int seed, float cx, float cy, float spreadX, float spreadY, int count, float scale, int dir, Color col) {
        var r = MakeRng(seed);
        using (var br = new SolidBrush(col)) {
            for (int i = 0; i < count; i++) {
                float fx = cx + (float)(r.NextDouble() - 0.5) * spreadX;
                float fy = cy + (float)(r.NextDouble() - 0.5) * spreadY;
                float s = scale * (0.65f + (float)r.NextDouble() * 0.7f);
                using (var p = new GraphicsPath()) {
                    p.AddClosedCurve(new PointF[] {
                        new PointF(fx + dir * 10 * s, fy),
                        new PointF(fx + dir * 2 * s, fy - 4.2f * s),
                        new PointF(fx - dir * 7 * s, fy - 1.2f * s),
                        new PointF(fx - dir * 12 * s, fy - 4.5f * s),
                        new PointF(fx - dir * 9.5f * s, fy),
                        new PointF(fx - dir * 12 * s, fy + 4.5f * s),
                        new PointF(fx - dir * 7 * s, fy + 1.2f * s),
                        new PointF(fx + dir * 2 * s, fy + 4.2f * s)
                    }, 0.35f);
                    g.FillPath(br, p);
                }
            }
        }
    }

    static void DrawManta(Graphics g, float cx, float cy, float s, float angleDeg, Color col) {
        var st = g.Save();
        g.TranslateTransform(cx, cy);
        g.RotateTransform(angleDeg);
        using (var p = new GraphicsPath()) {
            p.AddClosedCurve(new PointF[] {
                new PointF(38 * s, 0),
                new PointF(14 * s, -12 * s),
                new PointF(-8 * s, -42 * s),
                new PointF(-18 * s, -16 * s),
                new PointF(-28 * s, -4 * s),
                new PointF(-66 * s, -1.5f * s),
                new PointF(-28 * s, 4 * s),
                new PointF(-18 * s, 16 * s),
                new PointF(-8 * s, 42 * s),
                new PointF(14 * s, 12 * s)
            }, 0.35f);
            using (var br = new SolidBrush(col)) g.FillPath(br, p);
        }
        g.Restore(st);
    }

    static void DrawWhaleShark(Graphics g, float cx, float cy, float s, Color bodyCol, Color bellyCol) {
        var st = g.Save();
        g.TranslateTransform(cx, cy);
        using (var p = new GraphicsPath()) {
            p.AddClosedCurve(new PointF[] {
                new PointF(-210 * s, 6 * s),
                new PointF(-150 * s, -28 * s),
                new PointF(-30 * s, -38 * s),
                new PointF(-8 * s, -78 * s),
                new PointF(18 * s, -36 * s),
                new PointF(130 * s, -18 * s),
                new PointF(185 * s, -8 * s),
                new PointF(238 * s, -58 * s),
                new PointF(212 * s, 0),
                new PointF(232 * s, 46 * s),
                new PointF(182 * s, 10 * s),
                new PointF(110 * s, 24 * s),
                new PointF(10 * s, 38 * s),
                new PointF(-55 * s, 72 * s),
                new PointF(-82 * s, 36 * s),
                new PointF(-168 * s, 26 * s)
            }, 0.28f);
            using (var br = new LinearGradientBrush(new PointF(0, -80 * s), new PointF(0, 80 * s), bodyCol, bellyCol)) {
                g.FillPath(br, p);
            }
            var r = MakeRng(77);
            using (var dot = new SolidBrush(C(95, 195, 245, 255))) {
                for (int i = 0; i < 65; i++) {
                    float dx = -155 * s + (float)r.NextDouble() * 310 * s;
                    float dy = -26 * s + (float)r.NextDouble() * 38 * s;
                    float dr = (1.6f + (float)r.NextDouble() * 2.8f) * s;
                    if (p.IsVisible(dx, dy)) g.FillEllipse(dot, dx, dy, dr, dr);
                }
            }
        }
        g.Restore(st);
    }

    static void DrawCoralSilhouette(Graphics g, int seed, float yBase, Color col) {
        var r = MakeRng(seed);
        using (var p = new GraphicsPath()) {
            var pts = new System.Collections.Generic.List<PointF>();
            pts.Add(new PointF(-20, 740));
            for (int x = -20; x <= 1300; x += 28) {
                float h = (float)(Math.Sin(x * 0.012) * 26 + Math.Cos(x * 0.031) * 16 + r.NextDouble() * 14);
                pts.Add(new PointF(x, yBase - h));
            }
            pts.Add(new PointF(1300, 740));
            p.AddPolygon(pts.ToArray());
            using (var br = new SolidBrush(col)) g.FillPath(br, p);
        }
        using (var kelpPen = new Pen(col, 4f) { StartCap = LineCap.Round, EndCap = LineCap.Round }) {
            for (int i = 0; i < 18; i++) {
                float kx = 30 + i * 72 + r.Next(-20, 20);
                float kh = 55 + r.Next(35, 120);
                g.DrawBezier(kelpPen, kx, 720, kx - 18, 720 - kh * 0.35f, kx + 18, 720 - kh * 0.7f, kx - 6, 720 - kh);
            }
        }
    }

    static void DrawJellyfish(Graphics g, float cx, float cy, float s, Color mainCol, Color glowCol, int seed) {
        SoftGlow(g, cx, cy, 95 * s, 95 * s, C(95, glowCol.R, glowCol.G, glowCol.B));
        var r = MakeRng(seed);
        for (int i = 0; i < 9; i++) {
            float ox = (i - 4) * 9.5f * s;
            float len = (95 + r.Next(0, 75)) * s;
            float w1 = (float)(r.NextDouble() - 0.5) * 34 * s;
            float w2 = (float)(r.NextDouble() - 0.5) * 44 * s;
            using (var pen = new Pen(C(i % 2 == 0 ? 145 : 90, mainCol.R, mainCol.G, mainCol.B), (i == 3 || i == 4 || i == 5) ? 2.6f * s : 1.3f * s)) {
                g.DrawBezier(pen,
                    cx + ox, cy + 12 * s,
                    cx + ox + w1, cy + len * 0.36f,
                    cx + ox + w2, cy + len * 0.72f,
                    cx + ox + w1 * 0.6f, cy + len);
            }
        }
        using (var bell = new GraphicsPath()) {
            bell.AddBezier(cx - 52 * s, cy + 12 * s, cx - 56 * s, cy - 46 * s, cx + 56 * s, cy - 46 * s, cx + 52 * s, cy + 12 * s);
            bell.AddBezier(cx + 52 * s, cy + 12 * s, cx + 22 * s, cy + 22 * s, cx - 22 * s, cy + 22 * s, cx - 52 * s, cy + 12 * s);
            using (var br = new LinearGradientBrush(new PointF(cx, cy - 48 * s), new PointF(cx, cy + 24 * s),
                C(225, 255, 248, 255), C(110, mainCol.R, mainCol.G, mainCol.B))) {
                g.FillPath(br, bell);
            }
            using (var rim = new Pen(C(200, 255, 240, 255), 1.8f * s)) {
                g.DrawPath(rim, bell);
            }
        }
        SoftGlow(g, cx, cy - 6 * s, 32 * s, 22 * s, C(160, 255, 250, 255));
    }

    static void DrawLantern(Graphics g, float cx, float cy, float s, bool lit) {
        using (var wire = new Pen(C(180, 25, 30, 38), 1.6f)) {
            g.DrawLine(wire, cx, cy - 26 * s, cx, cy - 14 * s);
        }
        if (lit) {
            SoftGlow(g, cx, cy, 62 * s, 62 * s, C(120, 255, 155, 65));
            SoftGlow(g, cx, cy, 28 * s, 32 * s, C(195, 255, 220, 140));
        }
        RectangleF body = new RectangleF(cx - 13 * s, cy - 15 * s, 26 * s, 30 * s);
        using (var br = new LinearGradientBrush(body,
            lit ? C(245, 255, 232, 175) : C(210, 72, 68, 76),
            lit ? C(240, 238, 108, 52) : C(210, 44, 42, 50), 90f)) {
            g.FillEllipse(br, body);
        }
        using (var cap = new SolidBrush(C(235, 28, 24, 30))) {
            g.FillRectangle(cap, cx - 7 * s, cy - 17 * s, 14 * s, 3.5f * s);
            g.FillRectangle(cap, cx - 6 * s, cy + 14 * s, 12 * s, 3.5f * s);
        }
    }

    static void DrawWaterRipples(Graphics g, int seed, float topY, float botY, Color glowCol, int count) {
        var r = MakeRng(seed);
        for (int i = 0; i < count; i++) {
            float t = (float)r.NextDouble();
            float y = topY + t * (botY - topY);
            float x = (float)r.NextDouble() * 1280f;
            float w = (18f + (float)r.NextDouble() * 95f) * (0.4f + t * 1.1f);
            int a = (int)((1.0 - t * 0.55) * r.Next(22, 78));
            using (var pen = new Pen(C(a, glowCol.R, glowCol.G, glowCol.B), 1.2f + t * 1.4f)) {
                g.DrawLine(pen, x - w * 0.5f, y, x + w * 0.5f, y);
            }
        }
    }

    static void Vignette(Graphics g, int strength) {
        using (var path = new GraphicsPath()) {
            path.AddEllipse(-220, -160, 1720, 1040);
            using (var pgb = new PathGradientBrush(path)) {
                pgb.CenterColor = Color.FromArgb(0, 0, 0, 0);
                pgb.SurroundColors = new Color[] { Color.FromArgb(strength, 2, 6, 14) };
                pgb.FocusScales = new PointF(0.62f, 0.62f);
                g.FillRectangle(pgb, 0, 0, 1280, 720);
            }
        }
    }

    static void ApplySubtleDither(Bitmap bmp, int seed) {
        var rect = new Rectangle(0, 0, bmp.Width, bmp.Height);
        var data = bmp.LockBits(rect, ImageLockMode.ReadWrite, PixelFormat.Format32bppArgb);
        int bytes = Math.Abs(data.Stride) * bmp.Height;
        byte[] buf = new byte[bytes];
        System.Runtime.InteropServices.Marshal.Copy(data.Scan0, buf, 0, bytes);
        uint state = (uint)(seed * 747796405 + 2891336453);
        for (int i = 0; i < bytes; i += 4) {
            state = state * 1664525u + 1013904223u;
            int n = ((int)((state >> 24) & 7)) - 3;
            int b = buf[i] + n;
            int gr = buf[i + 1] + n;
            int rd = buf[i + 2] + n;
            buf[i] = (byte)(b < 0 ? 0 : (b > 255 ? 255 : b));
            buf[i + 1] = (byte)(gr < 0 ? 0 : (gr > 255 ? 255 : gr));
            buf[i + 2] = (byte)(rd < 0 ? 0 : (rd > 255 ? 255 : rd));
        }
        System.Runtime.InteropServices.Marshal.Copy(buf, 0, data.Scan0, bytes);
        bmp.UnlockBits(data);
    }

    static void SavePng(Bitmap bmp, string path, int seed) {
        ApplySubtleDither(bmp, seed);
        Directory.CreateDirectory(Path.GetDirectoryName(path));
        bmp.Save(path, ImageFormat.Png);
    }

    public static void RenderAll(string root) {
        string bgDir = Path.Combine(root, "assets", "images", "bg");
        string cgDir = Path.Combine(root, "assets", "images", "cg");
        string chDir = Path.Combine(root, "assets", "images", "character");
        string uiDir = Path.Combine(root, "assets", "images", "ui");

        // 1. title_night
        using (var bmp = new Bitmap(1280, 720, PixelFormat.Format32bppArgb))
        using (var g = InitG(bmp)) {
            FillMultiGrad(g, new Rectangle(0, 0, 1280, 720), 90f,
                new Color[] { C(3, 10, 24), C(7, 24, 48), C(12, 52, 82), C(8, 30, 50), C(3, 12, 24) },
                new float[] { 0f, 0.35f, 0.62f, 0.66f, 1f });
            DrawStars(g, 101, 190, 440, 210);
            SoftGlow(g, 990, 145, 210, 210, C(70, 175, 235, 255));
            SoftGlow(g, 990, 145, 85, 85, C(155, 225, 250, 255));
            using (var moon = new SolidBrush(C(245, 242, 250, 255))) g.FillEllipse(moon, 956, 111, 68, 68);
            // Distant headland + aquarium glass domes glowing cyan from within
            using (var hill = new SolidBrush(C(255, 6, 16, 30))) {
                g.FillPolygon(hill, new PointF[] { new PointF(0, 468), new PointF(210, 442), new PointF(460, 456), new PointF(830, 452), new PointF(1120, 438), new PointF(1280, 462), new PointF(1280, 475), new PointF(0, 475) });
            }
            SoftGlow(g, 500, 435, 250, 130, C(130, 53, 224, 184));
            SoftGlow(g, 690, 445, 160, 95, C(95, 91, 140, 255));
            using (var dome = new LinearGradientBrush(new Rectangle(340, 320, 320, 160), C(220, 38, 175, 175), C(240, 8, 35, 52), 90f)) {
                g.FillPie(dome, 350, 330, 290, 280, 180, 180);
                g.FillPie(dome, 595, 375, 190, 190, 180, 180);
            }
            using (var frame = new Pen(C(220, 8, 22, 36), 3f)) {
                for (int x = 380; x <= 610; x += 38) g.DrawLine(frame, x, 340, x, 472);
                g.DrawArc(frame, 350, 330, 290, 280, 180, 180);
                g.DrawArc(frame, 595, 375, 190, 190, 180, 180);
            }
            using (var bldg = new SolidBrush(C(255, 7, 18, 30))) {
                g.FillRectangle(bldg, 285, 445, 565, 28);
            }
            // Sea reflection
            FillMultiGrad(g, new Rectangle(0, 472, 1280, 248), 90f,
                new Color[] { C(255, 8, 36, 56), C(255, 5, 22, 38), C(255, 2, 10, 20) },
                new float[] { 0f, 0.45f, 1f });
            SoftGlow(g, 510, 525, 210, 85, C(85, 53, 224, 184));
            SoftGlow(g, 990, 545, 120, 110, C(75, 190, 235, 255));
            DrawWaterRipples(g, 102, 476, 712, C(165, 235, 250), 130);
            Vignette(g, 130);
            SavePng(bmp, Path.Combine(bgDir, "title_night.png"), 1);
        }

        // 2. hall_day & 3. hall_night
        foreach (bool isDay in new bool[] { true, false }) {
            using (var bmp = new Bitmap(1280, 720, PixelFormat.Format32bppArgb))
            using (var g = InitG(bmp)) {
                FillMultiGrad(g, new Rectangle(0, 0, 1280, 720), 90f,
                    isDay
                      ? new Color[] { C(24, 62, 92), C(36, 88, 122), C(22, 54, 80), C(14, 34, 52) }
                      : new Color[] { C(4, 12, 24), C(8, 26, 46), C(6, 18, 34), C(3, 8, 18) },
                    new float[] { 0f, 0.45f, 0.76f, 1f });
                // Panoramic 4-panel aquarium gallery windows
                Rectangle tankRect = new Rectangle(86, 108, 1108, 420);
                FillMultiGrad(g, tankRect, 90f,
                    isDay
                      ? new Color[] { C(88, 218, 242), C(32, 148, 192), C(14, 78, 122) }
                      : new Color[] { C(24, 152, 186), C(11, 78, 124), C(6, 32, 64) },
                    new float[] { 0f, 0.55f, 1f });
                LightRay(g, 290, 90, 210, 220, 528, C(isDay ? 75 : 48, 165, 248, 255));
                LightRay(g, 640, 120, 590, 260, 528, C(isDay ? 85 : 56, 145, 245, 240));
                LightRay(g, 970, 85, 1030, 210, 528, C(isDay ? 65 : 42, 165, 248, 255));
                DrawFishSchool(g, 201, 380, 260, 240, 95, 28, 1.0f, 1, C(150, 8, 42, 68));
                DrawFishSchool(g, 202, 870, 320, 260, 110, 34, 0.85f, -1, C(130, 10, 48, 76));
                DrawManta(g, 660, 235, 1.15f, -11f, C(170, 6, 36, 62));
                DrawCoralSilhouette(g, 203, 515, C(235, 6, 26, 44));
                DrawBubbles(g, 204, 75, 100, 1180, 120, 515, C(180, 245, 255));
                // Mullions & ceiling/floor architecture
                using (var wall = new SolidBrush(isDay ? C(255, 22, 46, 68) : C(255, 5, 14, 26))) {
                    g.FillRectangle(wall, 0, 0, 1280, 108);
                    g.FillRectangle(wall, 0, 108, 86, 420);
                    g.FillRectangle(wall, 1194, 108, 86, 420);
                    g.FillRectangle(wall, 352, 108, 22, 420);
                    g.FillRectangle(wall, 629, 108, 22, 420);
                    g.FillRectangle(wall, 906, 108, 22, 420);
                }
                using (var rim = new Pen(C(isDay ? 120 : 90, 95, 220, 240), 2f)) {
                    g.DrawRectangle(rim, 86, 108, 1108, 420);
                }
                // Polished floor reflection
                FillMultiGrad(g, new Rectangle(0, 528, 1280, 192), 90f,
                    isDay
                      ? new Color[] { C(245, 22, 68, 96), C(255, 12, 34, 52) }
                      : new Color[] { C(245, 8, 38, 62), C(255, 3, 10, 20) },
                    new float[] { 0f, 1f });
                SoftGlow(g, 640, 595, 520, 95, C(isDay ? 80 : 65, 53, 224, 205));
                DrawWaterRipples(g, 205, 535, 710, C(120, 225, 245), 65);
                Vignette(g, isDay ? 95 : 150);
                SavePng(bmp, Path.Combine(bgDir, isDay ? "hall_day.png" : "hall_night.png"), isDay ? 2 : 3);
            }
        }

        // 4. tank_corridor (Underwater Glass Arch Tunnel)
        using (var bmp = new Bitmap(1280, 720, PixelFormat.Format32bppArgb))
        using (var g = InitG(bmp)) {
            FillMultiGrad(g, new Rectangle(0, 0, 1280, 720), 90f,
                new Color[] { C(18, 138, 178), C(10, 82, 128), C(6, 42, 78), C(4, 20, 42) },
                new float[] { 0f, 0.42f, 0.78f, 1f });
            SoftGlow(g, 640, 60, 480, 260, C(115, 120, 245, 255));
            LightRay(g, 420, 110, 260, 280, 620, C(55, 150, 248, 255));
            LightRay(g, 660, 140, 640, 320, 620, C(65, 130, 245, 240));
            LightRay(g, 890, 95, 1020, 250, 620, C(50, 150, 248, 255));
            DrawManta(g, 410, 175, 1.35f, 14f, C(165, 5, 32, 58));
            DrawManta(g, 895, 230, 0.85f, -18f, C(135, 7, 38, 68));
            DrawFishSchool(g, 401, 640, 195, 520, 140, 45, 0.9f, 1, C(135, 8, 42, 72));
            DrawBubbles(g, 402, 95, 40, 1240, 30, 580, C(185, 245, 255));
            // Perspective curved tunnel ribs converging to center glowing doorway
            for (int i = 0; i < 6; i++) {
                float t = i / 5f;
                float insetX = 40 + t * 390;
                float insetTop = -30 + t * 250;
                float w = 1280 - insetX * 2;
                float h = (595 - insetTop) * 2;
                using (var rib = new Pen(C((int)(210 - t * 90), 5, 20, 38), 12f - t * 7f)) {
                    g.DrawArc(rib, insetX, insetTop, w, h, 180, 180);
                }
                using (var hi = new Pen(C((int)(95 - t * 45), 110, 235, 255), 2f)) {
                    g.DrawArc(hi, insetX + 3, insetTop + 3, w - 6, h - 6, 180, 180);
                }
            }
            // Tunnel walkway floor
            PointF[] floorPts = new PointF[] { new PointF(470, 520), new PointF(810, 520), new PointF(1140, 720), new PointF(140, 720) };
            using (var fl = new LinearGradientBrush(new PointF(640, 520), new PointF(640, 720), C(245, 10, 34, 56), C(255, 4, 14, 28))) {
                g.FillPolygon(fl, floorPts);
            }
            using (var rail = new Pen(C(140, 85, 225, 240), 2.2f)) {
                g.DrawLine(rail, 470, 520, 140, 720);
                g.DrawLine(rail, 810, 520, 1140, 720);
            }
            SoftGlow(g, 640, 445, 140, 110, C(95, 75, 230, 220));
            Vignette(g, 135);
            SavePng(bmp, Path.Combine(bgDir, "tank_corridor.png"), 4);
        }

        // 5. whale_tank (Colossal Deep Main Tank)
        using (var bmp = new Bitmap(1280, 720, PixelFormat.Format32bppArgb))
        using (var g = InitG(bmp)) {
            FillMultiGrad(g, new Rectangle(0, 0, 1280, 720), 90f,
                new Color[] { C(10, 72, 112), C(7, 48, 84), C(4, 24, 48), C(2, 10, 22) },
                new float[] { 0f, 0.38f, 0.78f, 1f });
            SoftGlow(g, 640, 80, 560, 260, C(95, 75, 215, 245));
            LightRay(g, 280, 95, 180, 250, 630, C(52, 125, 235, 255));
            LightRay(g, 620, 150, 560, 340, 630, C(68, 120, 245, 245));
            LightRay(g, 960, 105, 1040, 260, 630, C(48, 125, 235, 255));
            DrawWhaleShark(g, 635, 295, 1.55f, C(230, 8, 36, 62), C(210, 26, 82, 116));
            DrawFishSchool(g, 501, 360, 190, 280, 90, 36, 0.85f, 1, C(145, 14, 58, 92));
            DrawFishSchool(g, 502, 930, 405, 240, 80, 28, 0.75f, -1, C(130, 12, 52, 84));
            DrawCoralSilhouette(g, 503, 608, C(245, 4, 18, 34));
            DrawBubbles(g, 504, 110, 110, 1170, 40, 600, C(170, 240, 255));
            // Viewing gallery foreground ledge & railing
            using (var floor = new SolidBrush(C(255, 3, 10, 20))) g.FillRectangle(floor, 0, 622, 1280, 98);
            using (var rail = new Pen(C(110, 75, 185, 215), 2.5f)) {
                g.DrawLine(rail, 0, 586, 1280, 586);
                for (int x = 80; x < 1280; x += 160) g.DrawLine(rail, x, 586, x, 624);
            }
            Vignette(g, 145);
            SavePng(bmp, Path.Combine(bgDir, "whale_tank.png"), 5);
        }

        // 6. jelly_hall (Bioluminescent Moon Jellyfish Rotunda)
        using (var bmp = new Bitmap(1280, 720, PixelFormat.Format32bppArgb))
        using (var g = InitG(bmp)) {
            FillMultiGrad(g, new Rectangle(0, 0, 1280, 720), 90f,
                new Color[] { C(12, 8, 30), C(28, 18, 64), C(44, 26, 86), C(16, 10, 36) },
                new float[] { 0f, 0.42f, 0.76f, 1f });
            SoftGlow(g, 340, 310, 320, 280, C(75, 155, 95, 245));
            SoftGlow(g, 890, 290, 340, 280, C(75, 255, 115, 200));
            SoftGlow(g, 640, 360, 280, 240, C(65, 75, 215, 240));
            DrawJellyfish(g, 220, 235, 1.15f, C(185, 145, 255), C(150, 110, 255), 601);
            DrawJellyfish(g, 505, 185, 1.42f, C(255, 155, 225), C(255, 120, 205), 602);
            DrawJellyfish(g, 815, 225, 1.25f, C(135, 225, 255), C(95, 205, 255), 603);
            DrawJellyfish(g, 1060, 200, 0.98f, C(255, 165, 230), C(245, 120, 210), 604);
            DrawJellyfish(g, 365, 405, 0.78f, C(145, 235, 255), C(105, 210, 255), 605);
            DrawJellyfish(g, 680, 395, 0.88f, C(215, 155, 255), C(185, 120, 255), 606);
            DrawJellyfish(g, 955, 420, 0.68f, C(255, 175, 225), C(255, 130, 205), 607);
            DrawBubbles(g, 608, 85, 60, 1220, 40, 585, C(235, 195, 255));
            // Dark mirror floor
            FillMultiGrad(g, new Rectangle(0, 585, 1280, 135), 90f,
                new Color[] { C(235, 20, 14, 44), C(255, 8, 6, 20) }, new float[] { 0f, 1f });
            SoftGlow(g, 510, 625, 240, 65, C(65, 255, 135, 215));
            SoftGlow(g, 820, 625, 220, 65, C(60, 115, 215, 255));
            Vignette(g, 140);
            SavePng(bmp, Path.Combine(bgDir, "jelly_hall.png"), 6);
        }

        // 7. backyard (Aquarium Filtration & Catwalk Backstage)
        using (var bmp = new Bitmap(1280, 720, PixelFormat.Format32bppArgb))
        using (var g = InitG(bmp)) {
            FillMultiGrad(g, new Rectangle(0, 0, 1280, 720), 90f,
                new Color[] { C(16, 24, 34), C(26, 38, 52), C(18, 42, 58), C(10, 18, 28) },
                new float[] { 0f, 0.45f, 0.75f, 1f });
            // Overhead open tank glow from below catwalk
            FillMultiGrad(g, new Rectangle(120, 445, 1040, 215), 90f,
                new Color[] { C(36, 178, 198), C(16, 98, 136), C(8, 42, 68) }, new float[] { 0f, 0.5f, 1f });
            SoftGlow(g, 640, 470, 520, 150, C(110, 53, 224, 198));
            DrawWaterRipples(g, 701, 452, 645, C(185, 250, 255), 95);
            // Industrial filtration cylinders & pipes
            using (var tankBr = new LinearGradientBrush(new Rectangle(60, 110, 150, 340), C(46, 62, 78), C(24, 34, 46), 0f)) {
                g.FillRectangle(tankBr, 68, 130, 135, 315);
                g.FillRectangle(tankBr, 1075, 130, 135, 315);
            }
            using (var pipe = new Pen(C(235, 34, 48, 62), 14f)) {
                g.DrawLine(pipe, 0, 92, 1280, 92);
                g.DrawLine(pipe, 135, 92, 135, 140);
                g.DrawLine(pipe, 1142, 92, 1142, 140);
                g.DrawLine(pipe, 310, 0, 310, 445);
                g.DrawLine(pipe, 970, 0, 970, 445);
            }
            // Overhead work lamps
            foreach (float lx in new float[] { 420f, 860f }) {
                SoftGlow(g, lx, 145, 165, 140, C(95, 255, 225, 165));
                using (var bulb = new SolidBrush(C(245, 255, 244, 210))) g.FillEllipse(bulb, lx - 14, 118, 28, 18);
            }
            // Steel catwalk & blue feeding buckets
            using (var cat = new SolidBrush(C(250, 16, 24, 34))) {
                g.FillRectangle(cat, 0, 428, 1280, 22);
                g.FillRectangle(cat, 0, 650, 1280, 70);
            }
            using (var rail = new Pen(C(210, 62, 86, 106), 3f)) {
                g.DrawLine(rail, 0, 355, 1280, 355);
                for (int x = 60; x < 1280; x += 110) g.DrawLine(rail, x, 355, x, 428);
            }
            using (var bucket = new SolidBrush(C(240, 42, 138, 178))) {
                g.FillPolygon(bucket, new PointF[] { new PointF(510, 392), new PointF(548, 392), new PointF(543, 428), new PointF(515, 428) });
                g.FillPolygon(bucket, new PointF[] { new PointF(560, 396), new PointF(594, 396), new PointF(590, 428), new PointF(564, 428) });
            }
            Vignette(g, 135);
            SavePng(bmp, Path.Combine(bgDir, "backyard.png"), 7);
        }

        // 8. office (Night Guard Room & Desk Lamp + Guard Notebook)
        using (var bmp = new Bitmap(1280, 720, PixelFormat.Format32bppArgb))
        using (var g = InitG(bmp)) {
            FillMultiGrad(g, new Rectangle(0, 0, 1280, 720), 90f,
                new Color[] { C(20, 24, 34), C(34, 38, 50), C(26, 24, 32) },
                new float[] { 0f, 0.55f, 1f });
            // Window into dark blue aquarium corridor
            Rectangle win = new Rectangle(120, 95, 520, 290);
            FillMultiGrad(g, win, 90f, new Color[] { C(12, 58, 92), C(8, 32, 58) }, new float[] { 0f, 1f });
            SoftGlow(g, 380, 240, 220, 130, C(75, 53, 210, 200));
            using (var wf = new Pen(C(240, 18, 22, 30), 10f)) {
                g.DrawRectangle(wf, win);
                g.DrawLine(wf, 380, 95, 380, 385);
            }
            // Security CCTV monitors on right wall
            for (int m = 0; m < 2; m++) {
                Rectangle mon = new Rectangle(760 + m * 205, 145, 180, 115);
                FillMultiGrad(g, mon, 90f, new Color[] { C(18, 86, 118), C(10, 42, 68) }, new float[] { 0f, 1f });
                using (var mf = new Pen(C(245, 16, 20, 26), 7f)) g.DrawRectangle(mf, mon);
            }
            // Warm desk & desk lamp & open guard notebook
            using (var desk = new LinearGradientBrush(new Rectangle(0, 455, 1280, 265), C(74, 52, 38), C(36, 24, 18), 90f)) {
                g.FillRectangle(desk, 0, 465, 1280, 255);
            }
            SoftGlow(g, 620, 415, 380, 240, C(135, 255, 205, 125));
            using (var lampPen = new Pen(C(235, 42, 46, 52), 6f)) {
                g.DrawLines(lampPen, new PointF[] { new PointF(790, 470), new PointF(825, 345), new PointF(735, 295) });
            }
            using (var shade = new SolidBrush(C(245, 58, 72, 68))) {
                g.FillPolygon(shade, new PointF[] { new PointF(745, 285), new PointF(685, 320), new PointF(725, 342), new PointF(762, 302) });
            }
            // Open guard notebook
            using (var paper = new SolidBrush(C(245, 246, 236, 214))) {
                g.FillPolygon(paper, new PointF[] { new PointF(475, 488), new PointF(615, 482), new PointF(635, 542), new PointF(455, 548) });
                g.FillPolygon(paper, new PointF[] { new PointF(617, 482), new PointF(755, 488), new PointF(775, 548), new PointF(637, 542) });
            }
            Vignette(g, 135);
            SavePng(bmp, Path.Combine(bgDir, "office.png"), 8);
        }

        // 9. shore_day, 10. shore_night, 11. shore_rain
        foreach (string mode in new string[] { "day", "night", "rain" }) {
            using (var bmp = new Bitmap(1280, 720, PixelFormat.Format32bppArgb))
            using (var g = InitG(bmp)) {
                if (mode == "day") {
                    FillMultiGrad(g, new Rectangle(0, 0, 1280, 435), 90f,
                        new Color[] { C(58, 148, 215), C(125, 198, 238), C(218, 240, 248) },
                        new float[] { 0f, 0.62f, 1f });
                    SoftGlow(g, 980, 120, 260, 190, C(130, 255, 250, 225));
                    // Soft summer cumulus clouds
                    for (int c = 0; c < 6; c++) SoftGlow(g, 220 + c * 185, 275 + (c % 2) * 28, 150, 58, C(145, 255, 255, 255));
                } else if (mode == "night") {
                    FillMultiGrad(g, new Rectangle(0, 0, 1280, 435), 90f,
                        new Color[] { C(4, 10, 22), C(10, 28, 52), C(18, 48, 78) },
                        new float[] { 0f, 0.58f, 1f });
                    DrawStars(g, 901, 165, 360, 195);
                    SoftGlow(g, 960, 130, 150, 150, C(95, 195, 235, 255));
                    using (var m = new SolidBrush(C(240, 240, 248, 255))) g.FillEllipse(m, 935, 105, 50, 50);
                } else {
                    FillMultiGrad(g, new Rectangle(0, 0, 1280, 435), 90f,
                        new Color[] { C(18, 26, 36), C(32, 46, 58), C(46, 64, 78) },
                        new float[] { 0f, 0.58f, 1f });
                    for (int c = 0; c < 7; c++) SoftGlow(g, 140 + c * 175, 140 + (c % 3) * 35, 220, 90, C(85, 18, 26, 34));
                }
                // Distant peninsula + lighthouse
                using (var land = new SolidBrush(mode == "day" ? C(230, 52, 92, 118) : C(245, 8, 18, 30))) {
                    g.FillPolygon(land, new PointF[] { new PointF(0, 430), new PointF(180, 398), new PointF(430, 415), new PointF(690, 426), new PointF(690, 436), new PointF(0, 436) });
                }
                if (mode != "day") SoftGlow(g, 425, 405, 42, 26, C(180, 255, 220, 140));
                // Ocean water
                FillMultiGrad(g, new Rectangle(0, 432, 1280, 288), 90f,
                    mode == "day"
                      ? new Color[] { C(36, 138, 186), C(22, 98, 146), C(14, 62, 102) }
                      : (mode == "night"
                          ? new Color[] { C(10, 38, 64), C(6, 22, 42), C(3, 12, 24) }
                          : new Color[] { C(24, 40, 52), C(16, 28, 38), C(10, 18, 26) }),
                    new float[] { 0f, 0.55f, 1f });
                DrawWaterRipples(g, mode == "day" ? 902 : 903, 436, 680,
                    mode == "day" ? C(225, 250, 255) : C(155, 215, 245), 120);
                // Concrete harbor pier in foreground right
                using (var pier = new SolidBrush(mode == "day" ? C(245, 68, 82, 96) : C(250, 12, 20, 30))) {
                    g.FillPolygon(pier, new PointF[] { new PointF(740, 535), new PointF(1280, 515), new PointF(1280, 720), new PointF(560, 720) });
                }
                using (var bollard = new Pen(mode == "day" ? C(210, 42, 54, 66) : C(220, 28, 42, 58), 3f)) {
                    for (int i = 0; i < 5; i++) {
                        float bx = 770 + i * 115;
                        float by = 534 - i * 4;
                        g.DrawLine(bollard, bx, by, bx, by - 46);
                    }
                    g.DrawLine(bollard, 770, 500, 1230, 484);
                }
                if (mode == "rain") {
                    var rr = MakeRng(911);
                    using (var rp = new Pen(C(68, 195, 220, 238), 1.2f)) {
                        for (int i = 0; i < 280; i++) {
                            float rx = (float)rr.NextDouble() * 1320 - 20;
                            float ry = (float)rr.NextDouble() * 720;
                            g.DrawLine(rp, rx, ry, rx - 14, ry + 48);
                        }
                    }
                }
                Vignette(g, mode == "day" ? 80 : 140);
                SavePng(bmp, Path.Combine(bgDir, "shore_" + mode + ".png"), mode == "day" ? 9 : (mode == "night" ? 10 : 11));
            }
        }

        // 12. street_night (Seaside Town Slope at Night)
        using (var bmp = new Bitmap(1280, 720, PixelFormat.Format32bppArgb))
        using (var g = InitG(bmp)) {
            FillMultiGrad(g, new Rectangle(0, 0, 1280, 720), 90f,
                new Color[] { C(8, 10, 26), C(22, 20, 48), C(42, 30, 66), C(14, 14, 26) },
                new float[] { 0f, 0.42f, 0.7f, 1f });
            DrawStars(g, 1201, 120, 320, 175);
            // Town buildings & utility poles
            var r = MakeRng(1202);
            using (var bldg = new SolidBrush(C(250, 10, 12, 24))) {
                int[] hs = new int[] { 230, 280, 195, 250, 310, 290, 220, 260 };
                for (int i = 0; i < hs.Length; i++) {
                    int bx = i * 165 - 10;
                    g.FillRectangle(bldg, bx, hs[i], 158, 520 - hs[i]);
                    for (int wy = hs[i] + 24; wy < 470; wy += 36) {
                        for (int wx = bx + 20; wx < bx + 135; wx += 34) {
                            if (r.NextDouble() < 0.38) {
                                using (var wbr = new SolidBrush(C(185, 255, 214, 145))) g.FillRectangle(wbr, wx, wy, 16, 20);
                            }
                        }
                    }
                }
            }
            // Wet asphalt road & warm streetlamps + vending machine glow
            using (var road = new LinearGradientBrush(new Rectangle(0, 505, 1280, 215), C(18, 20, 34), C(8, 10, 18), 90f)) {
                g.FillRectangle(road, 0, 505, 1280, 215);
            }
            foreach (float sx in new float[] { 260f, 680f, 1060f }) {
                using (var pole = new Pen(C(245, 14, 16, 26), 6f)) g.DrawLine(pole, sx, 165, sx, 520);
                SoftGlow(g, sx + 18, 175, 155, 135, C(115, 255, 198, 125));
                SoftGlow(g, sx + 18, 565, 115, 55, C(70, 255, 198, 125));
                using (var bulb = new SolidBrush(C(245, 255, 238, 195))) g.FillEllipse(bulb, sx + 6, 162, 24, 14);
            }
            SoftGlow(g, 455, 455, 95, 85, C(95, 95, 215, 255));
            using (var vm = new SolidBrush(C(225, 175, 235, 255))) g.FillRectangle(vm, 436, 412, 38, 92);
            Vignette(g, 140);
            SavePng(bmp, Path.Combine(bgDir, "street_night.png"), 12);
        }

        // 13. festival_night (Midnight Opening — Lantern-Lit Aquarium Courtyard)
        using (var bmp = new Bitmap(1280, 720, PixelFormat.Format32bppArgb))
        using (var g = InitG(bmp)) {
            FillMultiGrad(g, new Rectangle(0, 0, 1280, 720), 90f,
                new Color[] { C(8, 14, 30), C(16, 36, 62), C(24, 58, 86), C(12, 20, 34) },
                new float[] { 0f, 0.45f, 0.72f, 1f });
            DrawStars(g, 1301, 130, 300, 180);
            // Glowing cyan aquarium entrance arch behind warm lanterns
            SoftGlow(g, 640, 395, 420, 210, C(130, 53, 224, 198));
            using (var arch = new LinearGradientBrush(new Rectangle(350, 230, 580, 290), C(210, 42, 185, 195), C(235, 10, 42, 68), 90f)) {
                g.FillPie(arch, 370, 240, 540, 520, 180, 180);
            }
            // Strings of paper lanterns draping across courtyard
            for (int row = 0; row < 2; row++) {
                float baseY = row == 0 ? 115f : 195f;
                using (var cord = new Pen(C(190, 24, 24, 32), 2f)) {
                    g.DrawBezier(cord, -20, baseY - 35, 420, baseY + 55, 860, baseY + 55, 1300, baseY - 35);
                }
                int cnt = row == 0 ? 11 : 9;
                for (int i = 0; i < cnt; i++) {
                    float t = (i + 0.5f) / cnt;
                    float lx = t * 1240 + 20;
                    float sag = (float)Math.Sin(t * Math.PI) * 52f;
                    DrawLantern(g, lx, baseY + sag, row == 0 ? 1.15f : 0.9f, true);
                }
            }
            // Wet courtyard reflections
            FillMultiGrad(g, new Rectangle(0, 515, 1280, 205), 90f,
                new Color[] { C(240, 18, 28, 44), C(255, 8, 12, 22) }, new float[] { 0f, 1f });
            SoftGlow(g, 640, 585, 480, 95, C(95, 255, 165, 85));
            SoftGlow(g, 640, 545, 280, 65, C(85, 53, 224, 198));
            DrawWaterRipples(g, 1302, 520, 710, C(255, 195, 120), 85);
            Vignette(g, 125);
            SavePng(bmp, Path.Combine(bgDir, "festival_night.png"), 13);
        }

        // 14. 9 Event CGs (Composing background + close-up lighting + heroine sprite + atmospheric bokeh)
        var cgSpecs = new[] {
            new { Key = "neru_end_good",   Bg = "festival_night.png", Char = "neru_smile.png",  Tone = "good",   Accent = C(53, 224, 184) },
            new { Key = "neru_end_normal", Bg = "festival_night.png", Char = "neru_normal.png", Tone = "normal", Accent = C(53, 224, 184) },
            new { Key = "neru_end_bad",    Bg = "shore_rain.png",     Char = "neru_sad.png",    Tone = "bad",    Accent = C(65, 110, 145) },
            new { Key = "utai_end_good",   Bg = "festival_night.png", Char = "utai_smile.png",  Tone = "good",   Accent = C(255, 122, 198) },
            new { Key = "utai_end_normal", Bg = "jelly_hall.png",     Char = "utai_normal.png", Tone = "normal", Accent = C(255, 122, 198) },
            new { Key = "utai_end_bad",    Bg = "hall_night.png",     Char = "utai_sad.png",    Tone = "bad",    Accent = C(95, 85, 135) },
            new { Key = "kanae_end_good",  Bg = "festival_night.png", Char = "kanae_blush.png", Tone = "good",   Accent = C(91, 140, 255) },
            new { Key = "kanae_end_normal",Bg = "festival_night.png", Char = "kanae_normal.png",Tone = "normal", Accent = C(91, 140, 255) },
            new { Key = "kanae_end_bad",   Bg = "hall_night.png",     Char = "kanae_sad.png",   Tone = "bad",    Accent = C(70, 95, 150) }
        };

        int cgSeed = 20;
        foreach (var sp in cgSpecs) {
            using (var bmp = new Bitmap(1280, 720, PixelFormat.Format32bppArgb))
            using (var g = InitG(bmp)) {
                string bgPath = Path.Combine(bgDir, sp.Bg);
                if (File.Exists(bgPath)) {
                    using (var bgImg = Image.FromFile(bgPath)) {
                        g.DrawImage(bgImg, new Rectangle(-40, -24, 1360, 768));
                    }
                }
                if (sp.Tone == "bad") {
                    using (var dim = new SolidBrush(C(145, 4, 8, 18))) g.FillRectangle(dim, 0, 0, 1280, 720);
                } else if (sp.Tone == "good") {
                    SoftGlow(g, 640, 310, 560, 380, C(110, sp.Accent.R, sp.Accent.G, sp.Accent.B));
                    SoftGlow(g, 640, 220, 420, 280, C(85, 255, 210, 140));
                } else {
                    SoftGlow(g, 640, 320, 480, 340, C(85, sp.Accent.R, sp.Accent.G, sp.Accent.B));
                }

                string chPath = Path.Combine(chDir, sp.Char);
                if (File.Exists(chPath)) {
                    using (var chImg = Image.FromFile(chPath)) {
                        // Cinematic close-up bust framing for Event CG
                        int drawH = 1280;
                        int drawW = (int)(chImg.Width * (drawH / (float)chImg.Height));
                        int drawX = (1280 - drawW) / 2 + (sp.Tone == "normal" ? 70 : 0);
                        int drawY = 18;
                        g.DrawImage(chImg, new Rectangle(drawX, drawY, drawW, drawH));
                    }
                }

                // Foreground cinematic bokeh & light leaks
                if (sp.Tone == "good") {
                    DrawBubbles(g, cgSeed * 13, 65, 40, 1240, 30, 690, C(255, 235, 195));
                    SoftGlow(g, 180, 140, 240, 200, C(75, 255, 190, 120));
                    SoftGlow(g, 1100, 160, 240, 200, C(75, sp.Accent.R, sp.Accent.G, sp.Accent.B));
                } else if (sp.Tone == "normal") {
                    DrawBubbles(g, cgSeed * 17, 40, 60, 1220, 50, 680, sp.Accent);
                } else {
                    Vignette(g, 185);
                }
                // Letterbox subtle cinema bars
                using (var bar = new SolidBrush(C(175, 2, 6, 12))) {
                    g.FillRectangle(bar, 0, 0, 1280, 24);
                    g.FillRectangle(bar, 0, 696, 1280, 24);
                }
                Vignette(g, 115);
                SavePng(bmp, Path.Combine(cgDir, sp.Key + ".png"), cgSeed++);
            }
        }

        // 15. ui/save_placeholder.png
        using (var bmp = new Bitmap(240, 160, PixelFormat.Format32bppArgb))
        using (var g = InitG(bmp)) {
            FillMultiGrad(g, new Rectangle(0, 0, 240, 160), 135f,
                new Color[] { C(5, 18, 34), C(12, 54, 82), C(8, 32, 52) },
                new float[] { 0f, 0.55f, 1f });
            SoftGlow(g, 120, 80, 85, 60, C(90, 53, 224, 184));
            DrawBubbles(g, 99, 18, 15, 225, 15, 145, C(165, 240, 255));
            Vignette(g, 90);
            SavePng(bmp, Path.Combine(uiDir, "save_placeholder.png"), 99);
        }
    }
}
'@

Add-Type -TypeDefinition $code -ReferencedAssemblies System.Drawing
[ArtGen]::RenderAll((Get-Location).Path)
Write-Host "ALL ARTWORK GENERATED SUCCESSFULLY"
