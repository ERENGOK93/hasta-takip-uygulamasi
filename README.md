# Hasta Takip Uygulaması

Expo (React Native) ile yapılmış, hastanın tedavi sürecini takip ettiği bir mobil uygulama iskeleti.

## Ekranlar
- **Ana Sayfa**: Tedavi durumu özeti, yaklaşan ilaç/randevu hatırlatıcıları, dikkat edilmesi gerekenler.
- **Profil**: Hasta bilgileri, kaldığı/gittiği hastaneler, geçmiş hastalıklar, kronik hastalıklar, ameliyatlar, bakım ekibi (doktor & hemşire).
- **Sağlık**: Hastalığın evresi, teşhis, ilaçlar ve olası yan etkileri (detaylı).

## Kurulum (VS Code'da)

1. Bu klasörü VS Code ile aç.
2. Terminalde bağımlılıkları kur:
   ```bash
   npm install
   ```
3. Uygulamayı başlat:
   ```bash
   npx expo start
   ```
4. Açılan QR kodu telefonundaki **Expo Go** uygulamasıyla okut, ya da terminalde
   `a` tuşuna basarak Android emülatöründe, `i` ile iOS simülatöründe aç.

> Expo Go uygulamasını App Store / Play Store'dan indirebilirsin.

## Veriyi değiştirmek

Şu an tüm hasta bilgileri `src/data/patientData.js` dosyasında sabit (mock) veri
olarak duruyor. Gerçek bir uygulama için:
- Bu veriyi bir backend'den (Firebase, Supabase, kendi API'n) çekecek şekilde değiştirebilirsin,
- Ya da en azından `AsyncStorage` ile cihazda saklayıp form ekranlarından
  düzenlenebilir hale getirebilirsin (istersen bir sonraki adımda bunu da ekleyebilirim).

## Proje yapısı

```
hasta-takip/
├── App.js
├── app.json
├── package.json
└── src/
    ├── components/       (Card, InfoRow, BulletItem, SectionTitle, ProfileHeader)
    ├── data/             (patientData.js — örnek veri)
    ├── navigation/        (AppNavigator.js — alt navbar)
    ├── screens/          (HomeScreen, ProfileScreen, HealthScreen)
    └── theme/            (renkler, spacing, radius)
```

## Sonraki adımlar için öneriler
- İlaç saatlerinde bildirim (expo-notifications)
- Veri girişi / düzenleme formları
- Birden fazla hasta profili desteği (yakın/hasta bakıcı kullanımı için)
- Giriş ekranı (login) ve gerçek bir backend bağlantısı


....