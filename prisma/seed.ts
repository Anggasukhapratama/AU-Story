import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // 1. Create default admin account
  const passwordHash = await bcrypt.hash("admin123", 10);
  await prisma.adminUser.upsert({
    where: { username: "admin" },
    update: {},
    create: {
      username: "admin",
      passwordHash,
      name: "Admin YuniAUAU",
    },
  });

  // 2. Seed demo story if not exists
  const existing = await prisma.story.findUnique({ where: { slug: "hp-yuni" } });
  if (existing) {
    console.log("Demo story 'hp-yuni' already exists. Skipping seed.");
    return;
  }

  await prisma.story.create({
    data: {
      slug: "hp-yuni",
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
          {
            name: "Nomor Tidak Dikenal",
            phone: "+62 857-0019-8821",
            relationship: "???",
            bio: "Tiba-tiba ngechat jam 20.10.",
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
                  text: "Iya gapapa kok, semangat kerjanya ya. Jangan lupa makan.",
                  timeLabel: "19:34",
                  order: 1,
                },
                {
                  senderName: "Raka",
                  isFromOwner: false,
                  text: "Makasih sayang. Nanti kalau udah pulang kabarin ya.",
                  timeLabel: "19:36",
                  order: 2,
                },
                {
                  senderName: "Yuni",
                  isFromOwner: true,
                  text: "Ka, kamu beneran di kantor?",
                  timeLabel: "21:18",
                  order: 3,
                },
                {
                  senderName: "Yuni",
                  isFromOwner: true,
                  text: "Aku baru aja liat mobil kamu parkir di seberang Kafe Kopi Senja.",
                  timeLabel: "21:19",
                  order: 4,
                },
                {
                  senderName: "Raka",
                  isFromOwner: false,
                  text: "Yun?? Tunggu, itu bukan kayak yang kamu pikirin!",
                  timeLabel: "21:32",
                  order: 5,
                },
                {
                  senderName: "Raka",
                  isFromOwner: false,
                  text: "Angkat telepon aku dong Yun, aku bisa jelasin semuanya.",
                  timeLabel: "21:38",
                  order: 6,
                },
                {
                  senderName: "Raka",
                  isFromOwner: false,
                  text: "Yun, kamu dimana?? Jangan matiin HP, aku udah di depan kafe.",
                  timeLabel: "21:45",
                  order: 7,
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
                  text: "Sal, tangan gue gemeteran banget sumpah.",
                  timeLabel: "21:10",
                  dateDivider: "Today",
                  order: 0,
                },
                {
                  senderName: "Salsa (Bestie)",
                  isFromOwner: false,
                  text: "Kenapa Yun?! Lu dimana sekarang?",
                  timeLabel: "21:11",
                  order: 1,
                },
                {
                  senderName: "Yuni",
                  isFromOwner: true,
                  text: "Di Kopi Senja. Gue liat Raka sama cewek lain, padahal dia bilang lembur. Gue udah fotoin, gue simpen di Hidden Album biar ga ketauan.",
                  timeLabel: "21:14",
                  order: 2,
                },
                {
                  senderName: "Yuni",
                  isFromOwner: true,
                  text: "PIN hidden album masih tanggal jadian kita dulu (1402). Kalo ada apa-apa cek Notes gue juga ya Sal.",
                  timeLabel: "21:15",
                  order: 3,
                },
                {
                  senderName: "Salsa (Bestie)",
                  isFromOwner: false,
                  text: "YUN SERIUSAN ITU FOTO YANG KAMU KIRIM TADI?! Gue otw sekarang, jangan kemana-mana!",
                  timeLabel: "21:36",
                  order: 4,
                },
              ],
            },
          },
          {
            name: "Nomor Tidak Dikenal",
            isGroup: false,
            unreadCount: 1,
            lastTimeLabel: "20:14",
            order: 2,
            messages: {
              create: [
                {
                  senderName: "Nomor Tidak Dikenal",
                  isFromOwner: false,
                  text: "Kalau kamu masih percaya pacarmu lagi lembur, coba mampir ke Kopi Senja Kemang malam ini.",
                  timeLabel: "20:10",
                  dateDivider: "Today",
                  order: 0,
                },
                {
                  senderName: "Yuni",
                  isFromOwner: true,
                  text: "Ini siapa ya?",
                  timeLabel: "20:12",
                  order: 1,
                },
                {
                  senderName: "Nomor Tidak Dikenal",
                  isFromOwner: false,
                  text: "Ga penting aku siapa. Yang penting kamu liat sendiri sebelum terlambat.",
                  timeLabel: "20:14",
                  order: 2,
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
            imageUrl: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800&q=80",
            caption: "Hujan di Kemang malam ini dingin banget.",
            dateLabel: "26 Nov 2026, 20:45",
            album: "Recents",
            order: 1,
          },
          {
            imageUrl: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&q=80",
            caption: "Waktu masih baik-baik aja di Bandung.",
            dateLabel: "14 Feb 2026",
            album: "Favorites",
            order: 2,
          },
          {
            imageUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
            caption: "BUKTI: Meja pojok Kopi Senja jam 21:08. Dia ketawa lepas banget sama cewek itu.",
            dateLabel: "26 Nov 2026, 21:08",
            album: "Hidden",
            order: 3,
          },
        ],
      },

      notes: {
        create: [
          {
            title: "List Belanja Bulanan",
            content: "- Susu oat 2 kotak\n- Kopi bubuk Arabica\n- Skincare sunscreen\n- Hadiah ulang tahun Mas Dimas",
            dateLabel: "24 Nov 2026, 14:10",
            isLocked: false,
            order: 0,
          },
          {
            title: "Untuk Raka (Belum Dikirim)",
            content:
              "Ka, sebenarnya dari bulan lalu aku udah ngerasa ada yang beda. Kamu makin sering bilang lembur, makin sering nutupin layar HP tiap aku duduk di sebelah kamu.\n\nTapi aku selalu berusaha percaya. Sampai malam ini aku liat sendiri di Kopi Senja.\n\nAku tinggalin HP ini di meja karena aku cuma butuh waktu sendiri. Jangan cari aku malam ini.",
            dateLabel: "26 Nov 2026, 21:25",
            isLocked: true,
            lockPin: "1402",
            order: 1,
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
            contactName: "Raka",
            phoneLabel: "mobile",
            callType: "missed",
            timeLabel: "21:39",
            duration: "",
            order: 1,
          },
          {
            contactName: "Raka",
            phoneLabel: "mobile",
            callType: "missed",
            timeLabel: "21:35",
            duration: "",
            order: 2,
          },
          {
            contactName: "Salsa (Bestie)",
            phoneLabel: "mobile",
            callType: "outgoing",
            timeLabel: "21:16",
            duration: "01:12",
            order: 3,
          },
          {
            contactName: "Mas Dimas",
            phoneLabel: "mobile",
            callType: "incoming",
            timeLabel: "18:05",
            duration: "03:45",
            order: 4,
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
          {
            authorName: "yuni 🌙",
            authorHandle: "@yuniaja_",
            content: "hujan deres banget malem ini, mood langsung terjun bebas.",
            timeLabel: "2h",
            likesCount: 9,
            retweetsCount: 0,
            repliesCount: 1,
            isOwner: true,
            order: 1,
          },
          {
            authorName: "salsa 🍒",
            authorHandle: "@salsabila_r",
            content: "WOY @yuniaja_ BALAS CHAT GUE SEKARANG!!",
            timeLabel: "10m",
            likesCount: 3,
            retweetsCount: 0,
            repliesCount: 2,
            isOwner: false,
            order: 2,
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
              { username: "raka.aditya", text: "tunggu aku kelar lembur yaa 🤍" },
            ]),
            order: 0,
          },
          {
            imageUrl: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&q=80",
            caption: "14.02 — grateful for every little moment.",
            likesCount: 342,
            dateLabel: "9 bulan yang lalu",
            commentsJson: JSON.stringify([
              { username: "raka.aditya", text: "selalu sama kamu terus." },
            ]),
            order: 1,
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
              "(suara hujan & musik kafe pelan)... Aku ga nyangka bakal liat ini dengan mata kepala sendiri. Aku cuma pengen rekam ini biar aku ga ngerasa gila sendiri nanti. Aku bakal pergi ke tempat yang tenang dulu. Maaf ya Sal...",
            order: 0,
          },
        ],
      },
    },
  });

  console.log("Seed completed! Admin: admin / admin123 | Demo story: /story/hp-yuni (PIN: 2611)");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
