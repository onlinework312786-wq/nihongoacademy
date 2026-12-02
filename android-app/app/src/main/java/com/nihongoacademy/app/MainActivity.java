package com.nihongoacademy.app;

import android.annotation.SuppressLint;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.tts.TextToSpeech;
import android.view.View;
import android.webkit.CookieManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.Toast;

import androidx.activity.OnBackPressedCallback;
import androidx.appcompat.app.AppCompatActivity;
import androidx.webkit.WebViewAssetLoader;

import java.util.Locale;

public class MainActivity extends AppCompatActivity implements TextToSpeech.OnInitListener {

    private static final String SITE_HOST = "onlinework312786-wq.github.io";
    private static final String SITE_PREFIX = "/nihongoacademy/";
    private static final String START_URL = "https://onlinework312786-wq.github.io/nihongoacademy/index.html";

    private WebView webView;
    private ProgressBar progressBar;
    private LinearLayout offlineOverlay;
    private LinearLayout splashOverlay;
    private WebViewAssetLoader assetLoader;
    private TextToSpeech textToSpeech;
    private boolean ttsReady = false;
    private boolean mainFrameError = false;
    private long lastBackPressMs = 0L;
    private final Handler mainHandler = new Handler(Looper.getMainLooper());

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        webView = findViewById(R.id.academy_webview);
        progressBar = findViewById(R.id.top_progress_bar);
        offlineOverlay = findViewById(R.id.offline_overlay);
        splashOverlay = findViewById(R.id.splash_overlay);
        Button retryButton = findViewById(R.id.retry_button);

        // Serve bundled local web assets under the official origin for instant 100% offline usage
        assetLoader = new WebViewAssetLoader.Builder()
            .setDomain(SITE_HOST)
            .addPathHandler(SITE_PREFIX, new WebViewAssetLoader.AssetsPathHandler(this))
            .build();

        textToSpeech = new TextToSpeech(this, this);

        configureWebView();

        retryButton.setOnClickListener(v -> {
            mainFrameError = false;
            offlineOverlay.setVisibility(View.GONE);
            webView.loadUrl(START_URL);
        });

        // Guarantee splash screen hides within 5 seconds
        mainHandler.postDelayed(this::hideSplash, 5000);

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (webView != null) {
                    webView.evaluateJavascript(
                        "(function() {" +
                        "  var imgM = document.getElementById('kanji-image-modal');" +
                        "  if (imgM && getComputedStyle(imgM).display !== 'none') { if (typeof closeImageModal === 'function') closeImageModal(); else imgM.style.display='none'; return 'handled'; }" +
                        "  if (typeof NavigationManager !== 'undefined' && typeof NavigationManager.canGoBack === 'function' && NavigationManager.canGoBack()) { NavigationManager.goBack(); return 'handled'; }" +
                        "  if (typeof NavigationManager !== 'undefined' && window.currentSection && window.currentSection !== 'home') { NavigationManager.goHome(); return 'handled'; }" +
                        "  return 'none';" +
                        "})()",
                        value -> {
                            if (value != null && value.contains("handled")) {
                                return;
                            }
                            if (webView.canGoBack()) {
                                webView.goBack();
                                return;
                            }
                            long now = System.currentTimeMillis();
                            if (now - lastBackPressMs < 2000) {
                                finish();
                            } else {
                                lastBackPressMs = now;
                                Toast.makeText(MainActivity.this, "অ্যাপ থেকে বের হতে আবার ব্যাক চাপুন", Toast.LENGTH_SHORT).show();
                            }
                        }
                    );
                } else {
                    finish();
                }
            }
        });

        if (savedInstanceState != null) {
            webView.restoreState(savedInstanceState);
        } else {
            webView.loadUrl(START_URL);
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    private void configureWebView() {
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setLoadsImagesAutomatically(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);
        settings.setAllowFileAccess(false);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        settings.setUserAgentString(settings.getUserAgentString() + " NihongoAcademyApp/5.0.7");

        CookieManager cookieManager = CookieManager.getInstance();
        cookieManager.setAcceptCookie(true);
        cookieManager.setAcceptThirdPartyCookies(webView, true);

        webView.addJavascriptInterface(new AndroidBridge(), "AndroidBridge");

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onProgressChanged(WebView view, int newProgress) {
                if (newProgress >= 100) {
                    progressBar.setVisibility(View.GONE);
                } else {
                    progressBar.setVisibility(View.VISIBLE);
                    progressBar.setProgress(newProgress);
                }
            }
        });

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                if (request == null || request.getUrl() == null || assetLoader == null) {
                    return super.shouldInterceptRequest(view, request);
                }
                Uri uri = request.getUrl();
                String host = uri.getHost() != null ? uri.getHost().toLowerCase(Locale.US) : "";
                String path = uri.getPath() != null ? uri.getPath() : "";

                if (SITE_HOST.equals(host)) {
                    if ("/nihongoacademy".equals(path) || SITE_PREFIX.equals(path)) {
                        uri = Uri.parse(START_URL);
                    }
                    if (path.startsWith(SITE_PREFIX) || "/nihongoacademy".equals(path)) {
                        WebResourceResponse localResp = assetLoader.shouldInterceptRequest(uri);
                        if (localResp != null) {
                            return localResp;
                        }
                    }
                }
                return super.shouldInterceptRequest(view, request);
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (uri == null) return false;
                String scheme = uri.getScheme() != null ? uri.getScheme().toLowerCase(Locale.US) : "";
                String host = uri.getHost() != null ? uri.getHost().toLowerCase(Locale.US) : "";

                // Keep academy site inside WebView
                if (("https".equals(scheme) || "http".equals(scheme)) && host.equals(SITE_HOST)) {
                    return false;
                }

                // Open WhatsApp, phone, mailto, Google Play, external links in native app
                try {
                    Intent intent = new Intent(Intent.ACTION_VIEW, uri);
                    startActivity(intent);
                } catch (Exception e) {
                    Toast.makeText(MainActivity.this, "লিংকটি খোলা যাচ্ছে না", Toast.LENGTH_SHORT).show();
                }
                return true;
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                if (!mainFrameError) {
                    offlineOverlay.setVisibility(View.GONE);
                }
                hideSplash();
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                super.onReceivedError(view, request, error);
                if (request != null && request.isForMainFrame()) {
                    mainFrameError = true;
                    offlineOverlay.setVisibility(View.VISIBLE);
                    hideSplash();
                }
            }
        });
    }

    private void hideSplash() {
        if (splashOverlay != null && splashOverlay.getVisibility() == View.VISIBLE) {
            splashOverlay.animate()
                .alpha(0f)
                .setDuration(250)
                .withEndAction(() -> splashOverlay.setVisibility(View.GONE))
                .start();
        }
    }

    @Override
    public void onInit(int status) {
        if (status == TextToSpeech.SUCCESS && textToSpeech != null) {
            int res = textToSpeech.setLanguage(Locale.JAPAN);
            ttsReady = (res != TextToSpeech.LANG_MISSING_DATA && res != TextToSpeech.LANG_NOT_SUPPORTED);
        }
    }

    public class AndroidBridge {
        @JavascriptInterface
        public void speakJapanese(String text) {
            if (text == null || text.trim().isEmpty()) return;
            mainHandler.post(() -> {
                if (ttsReady && textToSpeech != null) {
                    textToSpeech.setSpeechRate(0.95f);
                    textToSpeech.speak(text, TextToSpeech.QUEUE_FLUSH, null, "mna_tts_" + System.currentTimeMillis());
                }
            });
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        if (webView != null) {
            webView.saveState(outState);
        }
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (webView != null) {
            webView.onPause();
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) {
            webView.onResume();
        }
    }

    @Override
    protected void onDestroy() {
        if (textToSpeech != null) {
            textToSpeech.stop();
            textToSpeech.shutdown();
        }
        if (webView != null) {
            webView.destroy();
        }
        super.onDestroy();
    }
}
