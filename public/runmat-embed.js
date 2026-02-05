/*
Define a custom HTML element <runmat-embed> that embeds a RunMat iframe.

Usage:
<runmat-embed>
<iframe width="100%" height="500" frameborder="0"></iframe>

<script type="text/plain" class="matlab-script">
... MATLAB script ...
</script>

</runmat-embed>

You can also specify the MATLAB script URL via attribute:
<runmat-embed script="relative-or-absolute-url-to-matlab-script">
<iframe width="100%" height="500" frameborder="0"></iframe>
</runmat-embed>
*/
class RunMatEmbed extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    // Initialize immediately if document is ready
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => this.initialize());
    } else {
      this.initialize();
    }
  }

  initialize() {
    // Get existing iframe
    this.iframe = this.querySelector("iframe");
    if (!this.iframe) {
      console.error("Missing iframe element in runmat-embed");
      return;
    }

    const encodePlain = (text) => {
      // replace &lt; and &gt; with < and >
      const text2 = text.replace(/&lt;/g, "<").replace(/&gt;/g, ">");
      return btoa(text2); // base64 encode
    };

    // Extract and hide script element
    const scriptElement = this.querySelector("script.matlab-script");

    let scriptBase64;
    if (scriptElement) {
      const matlabScript = scriptElement.textContent.trim();
      scriptBase64 = encodePlain(matlabScript);
    } else if (this.attributes.script) {
      // If script URL is provided, fetch it and encode
      const scriptUrl = this.attributes.script.value;
      this.loadScriptFromUrl(scriptUrl);
      return; // Will set iframe src after loading
    } else {
      // No script provided - just load the embed without a script
      scriptBase64 = null;
    }

    // Get RunMat embed URL from attribute or use default
    const defaultRunMatUrl = "https://magland.github.io/runmat-embed";
    const runMatUrl = this.attributes["runmat-url"]?.value || defaultRunMatUrl;

    // Set iframe src
    if (scriptBase64) {
      this.iframe.src = `${runMatUrl}/?script=${scriptBase64}`;
    } else {
      this.iframe.src = runMatUrl;
    }
  }

  async loadScriptFromUrl(url) {
    try {
      // Handle relative URLs
      let absoluteUrl = url;
      if (url.startsWith("./") || url.startsWith("../")) {
        const baseUrl = window.location.href;
        absoluteUrl = new URL(url, baseUrl).href;
      }

      const response = await fetch(absoluteUrl);
      if (!response.ok) {
        throw new Error(`Failed to fetch script: ${response.statusText}`);
      }

      const scriptContent = await response.text();
      const scriptBase64 = btoa(scriptContent);

      // Get RunMat embed URL from attribute or use default
      const defaultRunMatUrl = "https://magland.github.io/runmat-embed";
      const runMatUrl = this.attributes["runmat-url"]?.value || defaultRunMatUrl;

      // Set iframe src
      this.iframe.src = `${runMatUrl}/?script=${scriptBase64}`;
    } catch (error) {
      console.error("Error loading MATLAB script:", error);
      // Display error in iframe (optional)
      this.iframe.srcdoc = `
        <html>
          <body style="font-family: Arial; padding: 20px;">
            <h3>Error loading MATLAB script</h3>
            <p>${error.message}</p>
          </body>
        </html>
      `;
    }
  }
}

customElements.define("runmat-embed", RunMatEmbed);
