chrome.runtime.onInstalled.addListener(async () => {
  const error = {
    message: "No support for WebAuthn",
    name: "AbortError",
  };
  chrome.webAuthenticationProxy.onCreateRequest.addListener(async ({requestId}) => {
    chrome.webAuthenticationProxy.completeCreateRequest({
      requestId,
      error,
    });
  });
  chrome.webAuthenticationProxy.onGetRequest.addListener(async ({requestId}) => {
    chrome.webAuthenticationProxy.completeGetRequest({
      requestId,
      error,
    });
  });
  chrome.webAuthenticationProxy.attach();
});
