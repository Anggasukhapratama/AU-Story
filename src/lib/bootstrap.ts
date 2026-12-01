import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

let bootstrapPromise: Promise<void> | null = null;

/**
 * Ensures the default admin user and demo story exist on a fresh database
 * (especially useful right after deploying to Vercel + PostgreSQL).
 */
export async function ensureBootstrapped() {
  if (!bootstrapPromise) {
    bootstrapPromise = runBootstrap().catch((err) => {
      bootstrapPromise = null;
      console.error("Bootstrap check skipped/failed:", err);
    });
  }
  return bootstrapPromise;
}

async function runBootstrap() {
  const adminCount = await prisma.adminUser.count();
  if (adminCount === 0) {
    const defaultUser = process.env.ADMIN_USERNAME || "admin";
    const defaultPass = process.env.ADMIN_PASSWORD || "admin123";
    const passwordHash = await bcrypt.hash(defaultPass, 10);
    await prisma.adminUser.create({
      data: {
        username: defaultUser,
        passwordHash,
        name: "Admin YuniAUAU",
      },
    });
  }

  const storyCount = await prisma.story.count();
  if (storyCount === 0) {
    await prisma.story.create({
      data: {
        slug: "AU-Web",
        title: "HP Yuni — Malam Sebelum Hilang",
        description:
          "HP milik Yuni ditemukan tertinggal di meja kafe jam 21.47. Buka sandinya dan cari tahu apa yang sebenarnya terjadi malam itu.",
        ownerName: "Yuni",
        isPublished: true,
        lockWallpaper: "gradient-midnight",
        homeWallpaper: "gradient-aurora",
        statusTime: "21:47",
        statusDate: "Kamis, 26 November",
        batteryLevel: 24,
        carrierName: "Telkomsel",
        passcodeEnabled: true,
        passcodeLength: 4,
        passcode: "2611",
        passcodeClue: "Tanggal dan bulan hari ini di layar kunci (DDMM).",
        hiddenAlbumPin: "1402",
        xDisplayName: "yuni 🌙",
        xHandle: "@yuniaja_",
        xBio: "cuma tempat sambat tengah malem. jangan spill ke rl.",
        xFollowers: "142",
        xFollowing: "89",
        igUsername: "yuni.prameswari",
        igDisplayName: "Yuni Prameswari",
        igBio: "jakarta | coffee, rain & midnight drives",
        igFollowers: "1.248",
        igFollowing: "412",
        lockNotifications: {
          create: [
            {
              appName: "Messages",
              title: "Raka",
              body: "Yun, kamu dimana?? Jangan matiin HP, aku udah di depan kafe.",
              timeLabel: "2m ago",
              order: 0,
            },
            {
              appName: "Phone",
              title: "Missed Call",
              body: "Raka (3 missed calls)",
              timeLabel: "5m ago",
              order: 1,
            },
            {
              appName: "Messages",
              title: "Salsa (Bestie)",
              body: "YUN SERIUSAN ITU FOTO YANG KAMU KIRIM TADI?!",
              timeLabel: "11m ago",
              order: 2,
            },
          ],
        },
        contacts: {
          create: [
            {
              name: "Raka",
              phone: "+62 812-9044-2211",
              relationship: "Pacar (?)",
              bio: "Katanya lagi lembur di kantor Sudirman.",
            },
            {
              name: "Salsa (Bestie)",
              phone: "+62 813-7781-0092",
              relationship: "Sahabat",
              bio: "Selalu paling cepet kalau urusan gosip & darurat.",
            },
            {
              name: "Mas Dimas",
              phone: "+62 811-2209-4431",
              relationship: "Kakak",
              bio: "Jangan lupa kabarin kalau pulang malem.",
            },
          ],
        },
        chats: {
          create: [
            {
              name: "Raka",
              isGroup: false,
              unreadCount: 3,
              lastTimeLabel: "21:45",
              order: 0,
              messages: {
                create: [
                  {
                    senderName: "Raka",
                    isFromOwner: false,
                    text: "Sayang, maaf ya malam ini aku ga bisa jemput. Lembur banget nih di kantor 😭",
                    timeLabel: "19:30",
                    dateDivider: "Today",
                    order: 0,
                  },
                  {
                    senderName: "Yuni",
                    isFromOwner: true,
                    text: "Ka, kamu beneran di kantor? Aku baru aja liat mobil kamu parkir di seberang Kafe Kopi Senja.",
                    timeLabel: "21:19",
                    order: 1,
                  },
                  {
                    senderName: "Raka",
                    isFromOwner: false,
                    text: "Yun, kamu dimana?? Jangan matiin HP, aku udah di depan kafe.",
                    timeLabel: "21:45",
                    order: 2,
                  },
                ],
              },
            },
            {
              name: "Salsa (Bestie)",
              isGroup: false,
              unreadCount: 1,
              lastTimeLabel: "21:36",
              order: 1,
              messages: {
                create: [
                  {
                    senderName: "Yuni",
                    isFromOwner: true,
                    text: "Sal, gue liat Raka sama cewek lain di Kopi Senja. Fotonya gue simpen di Hidden Album (PIN 1402). Cek Notes gue juga ya.",
                    timeLabel: "21:15",
                    dateDivider: "Today",
                    order: 0,
                  },
                  {
                    senderName: "Salsa (Bestie)",
                    isFromOwner: false,
                    text: "YUN SERIUSAN ITU FOTO YANG KAMU KIRIM TADI?! Gue otw sekarang!",
                    timeLabel: "21:36",
                    order: 1,
                  },
                ],
              },
            },
          ],
        },
        photos: {
          create: [
            {
              imageUrl: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80",
              caption: "Kopi sore sebelum semuanya berantakan.",
              dateLabel: "26 Nov 2026, 17:20",
              album: "Recents",
              order: 0,
            },
            {
              imageUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
              caption: "BUKTI: Meja pojok Kopi Senja jam 21:08.",
              dateLabel: "26 Nov 2026, 21:08",
              album: "Hidden",
              order: 1,
            },
          ],
        },
        notes: {
          create: [
            {
              title: "Untuk Raka (Belum Dikirim)",
              content:
                "Ka, aku tinggalin HP ini di meja karena aku cuma butuh waktu sendiri. Jangan cari aku malam ini.",
              dateLabel: "26 Nov 2026, 21:25",
              isLocked: true,
              lockPin: "1402",
              order: 0,
            },
          ],
        },
        callLogs: {
          create: [
            {
              contactName: "Raka",
              phoneLabel: "mobile",
              callType: "missed",
              timeLabel: "21:42",
              duration: "",
              order: 0,
            },
            {
              contactName: "Salsa (Bestie)",
              phoneLabel: "mobile",
              callType: "outgoing",
              timeLabel: "21:16",
              duration: "01:12",
              order: 1,
            },
          ],
        },
        tweets: {
          create: [
            {
              authorName: "yuni 🌙",
              authorHandle: "@yuniaja_",
              content: "ternyata bener kata orang, firasat cewek jarang banget meleset ya.",
              timeLabel: "32m",
              likesCount: 14,
              retweetsCount: 2,
              repliesCount: 5,
              isOwner: true,
              order: 0,
            },
          ],
        },
        igPosts: {
          create: [
            {
              imageUrl: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80",
              caption: "quiet afternoon before the storm ☕🌧️",
              likesCount: 184,
              dateLabel: "4 jam yang lalu",
              commentsJson: JSON.stringify([
                { username: "salsabila.r", text: "aesthetic bgtt yun 😍" },
              ]),
              order: 0,
            },
          ],
        },
        voiceMemos: {
          create: [
            {
              title: "Kopi Senja — 21.22",
              dateLabel: "26 Nov 2026",
              durationLabel: "00:38",
              audioUrl: "",
              transcript:
                "(suara hujan & musik kafe pelan)... Aku cuma pengen rekam ini biar aku ga ngerasa gila sendiri nanti.",
              order: 0,
            },
          ],
        },
        cctvCameras: {
          create: [
            {
              cameraCode: "CAM-01",
              locationName: "Kopi Senja — Area Parkir Depan",
              status: "REC",
              timestampLabel: "26/11/2026 21:08:14",
              mediaUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
              mediaType: "image",
              nightVision: true,
              caption: "Terlihat mobil sedan hitam parkir di seberang kafe pukul 21:06.",
              isLocked: false,
              lockPin: "",
              order: 0,
            },
            {
              cameraCode: "CAM-02",
              locationName: "Lorong Belakang Kafe",
              status: "OFFLINE",
              timestampLabel: "26/11/2026 21:27:00",
              mediaUrl: "",
              mediaType: "image",
              nightVision: true,
              caption: "Sinyal kamera terputus mendadak tepat setelah Yuni meninggalkan meja.",
              isLocked: false,
              lockPin: "",
              order: 1,
            },
          ],
        },
      },
    });
  }
}
