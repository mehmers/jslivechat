# BeeMessenger HTML LiveChat Plugin

Bu klasör, herhangi bir web sitesine (HTML, PHP, Laravel, WordPress vb.) ekleyebileceğiniz saf JavaScript LiveChat eklentisini içerir.

## Dosya Yapısı

- `beemessenger-chat.js`: Tüm mantığı, CSS'i ve API iletişimini içeren tek dosya.

## Nasıl Kullanılır?

### 1. Dosyayı Yükleyin
`beemessenger-chat.js` dosyasını sunucunuzda erişilebilir bir yere (örneğin `public/js/` veya `assets/js/` klasörüne) yükleyin.

### 2. Sitenize Ekleyin
Web sitenizin `</body>` etiketinden hemen önce aşağıdaki kod bloğunu ekleyin. `src` kısmını dosyanın gerçek yoluyla değiştirin.

```html
<!-- BeeMessenger Plugin -->
<script src="/path/to/beemessenger-chat.js"></script>

<script>
  // Widget'ı başlat
  const liveChat = new BeeMessengerChat({
    apiUrl: 'http://localhost:3004', // API Adresiniz
    token: 'YOUR_TOKEN_HERE',        // BeeMessenger'dan aldığınız token
    
    // Opsiyonel Ayarlar
    primaryColor: '#3B82F6',         // Ana renk
    title: 'Canlı Destek',           // Başlık
    subtitle: 'Size nasıl yardımcı olabiliriz?', // Alt başlık
    placeholder: 'Mesajınızı yazın...', // Mesaj kutusu yazısı
    position: 'bottom-right'         // bottom-right veya bottom-left
  });
</script>
```

## Yapılandırma Seçenekleri

| Parametre | Tip | Zorunlu | Varsayılan | Açıklama |
|-----------|-----|---------|------------|----------|
| `apiUrl` | String | Evet | - | BeeMessenger API adresi (örn: `https://api.domain.com`) |
| `token` | String | Evet | - | Projeniz için oluşturulmuş LiveChat token'ı |
| `primaryColor` | String | Hayır | `#3B82F6` | Widget'ın ana rengi (hex kodu) |
| `title` | String | Hayır | `Canlı Destek` | Header başlığı |
| `subtitle` | String | Hayır | `...` | Header alt başlığı |
| `position` | String | Hayır | `bottom-right` | Konum (`bottom-right`, `bottom-left`) |

## Laravel/PHP Örneği

Laravel Blade şablonunuzda (`layout.blade.php` veya `footer.blade.php`):

```php
{{-- Footer'ın en altı --}}
<script src="{{ asset('js/beemessenger-chat.js') }}"></script>
<script>
    new BeeMessengerChat({
        apiUrl: '{{ config("app.api_url") }}',
        token: '{{ $liveChatToken }}',
        primaryColor: '#ff9f43'
    });
</script>
```
