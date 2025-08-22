// Mobile build configuration
module.exports = {
  build: {
    target: 'mobile',
    platform: 'web',
    output: 'dist',
    publicPath: '/',
    // Disable SFTP deployment entirely to prevent null reference errors
    deployment: {
      type: 'static', // Use static deployment instead of SFTP
      sftp: null, // Explicitly set to null to disable SFTP
      static: {
        enabled: true,
        outputDir: 'dist',
        isPublic: true // Explicitly define isPublic for static deployment
      }
    }
  },
  // Static hosting configuration
  static: {
    enabled: true,
    outputDir: 'dist',
    baseUrl: '/',
    isPublic: true,
    compression: true,
    caching: {
      enabled: true,
      maxAge: 31536000 // 1 year for static assets
    }
  },
  // Build optimization
  optimization: {
    minify: true,
    treeshake: true,
    splitChunks: true
  }
}
