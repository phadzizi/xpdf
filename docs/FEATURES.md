# xpdf Feature Inventory

This document lists the features planned for xpdf, grouped by product area and likely release priority.

## Core PDF Utilities

### Merge PDFs

- Upload multiple PDF files.
- Reorder files before merging.
- Remove selected files before processing.
- Merge into a single downloadable PDF.
- Preserve source page order within each file.

### Split PDF

- Upload one PDF.
- Split by page ranges, for example `1-3,4-6,7`.
- Split every page into a separate PDF.
- Download results as a ZIP when multiple files are produced.

### Extract Pages

- Upload one PDF.
- Select pages with syntax like `1,3,5-8`.
- Generate a new PDF from selected pages.
- Preserve original page order unless a custom order is provided later.

### Reorder Pages

- Upload one PDF.
- Display page thumbnails.
- Drag pages into a new order.
- Delete pages before exporting.
- Download the reordered PDF.

### Rotate Pages

- Rotate all pages.
- Rotate selected pages.
- Support 90, 180, and 270 degree rotation.
- Preview page orientation before export.

### Delete Pages

- Upload one PDF.
- Select pages to remove.
- Export a new PDF without deleted pages.

### Compress PDF

- Upload one PDF.
- Choose compression level: low, medium, or high.
- Show original size and compressed size.
- Download compressed PDF.

### Repair PDF

- Attempt to open and rewrite malformed PDFs.
- Return a cleaned PDF when repair succeeds.
- Return structured errors when repair is not possible.

## Conversion Features

### Images to PDF

- Upload multiple images.
- Reorder images.
- Choose page size.
- Choose portrait or landscape orientation.
- Fit, fill, or center images on pages.
- Export as a single PDF.

### PDF to Images

- Upload one PDF.
- Convert selected pages to PNG or JPEG.
- Choose output resolution.
- Download individual images or ZIP.

### PDF to Text

- Upload one PDF.
- Extract text from all pages or selected pages.
- Return plain text.
- Optionally return JSON grouped by page.
- Download extracted text as `.txt`.

### PDF to Markdown

- Extract text and basic heading/list structure.
- Download generated Markdown.
- Mark as experimental because formatting quality will vary.

### Office to PDF

- Convert DOCX, PPTX, and XLSX to PDF.
- Likely requires LibreOffice or another conversion engine.
- Keep out of first release unless deployment supports the dependency.

## Editing and Enhancement Features

### Add Watermark

- Add text watermark.
- Add image watermark.
- Configure opacity, position, rotation, and page range.

### Add Page Numbers

- Add page numbers to selected pages.
- Configure position, starting number, and format.
- Preview placement before export.

### Add Header and Footer

- Add text to top or bottom of pages.
- Support page numbers, date, and custom text tokens.
- Configure alignment and margins.

### Crop Pages

- Upload one PDF.
- Define crop box visually or with numeric margins.
- Apply crop to all pages or selected pages.

### Resize Pages

- Convert pages to a selected page size.
- Fit content within new dimensions.
- Preserve aspect ratio.

### Flatten PDF

- Flatten annotations and form fields.
- Export a static PDF.

### Remove Annotations

- Remove highlights, comments, stamps, and markup.
- Export a clean PDF.

## Security Features

### Protect PDF

- Add password protection.
- Configure permissions where supported:
  - printing
  - copying
  - editing
  - form filling

### Unlock PDF

- Remove password protection when the user provides the correct password.
- Reject locked files without a valid password.

### Redact PDF

- Search text and mark matches for redaction.
- Manually select redaction areas.
- Permanently apply redactions.
- Require clear confirmation before export.

### Remove Metadata

- Remove title, author, subject, keywords, creator, and producer metadata.
- Remove embedded document info where supported.

## Inspection Features

### View Metadata

- Show page count.
- Show title, author, subject, creator, producer.
- Show creation and modification dates.
- Show encryption status.
- Show file size and PDF version when available.

### Page Count

- Quickly return page count for uploaded PDFs.
- Useful as a lightweight API endpoint and frontend pre-check.

### Font and Image Inventory

- List embedded fonts.
- List image count and approximate image sizes.
- Useful for diagnosing large PDFs.

### Compare PDFs

- Upload two PDFs.
- Compare page count and metadata.
- Later: visual or text difference comparison.

## OCR Features

### OCR PDF

- Upload scanned PDF.
- Run OCR on selected pages or all pages.
- Produce searchable PDF.
- Produce extracted text.
- Requires Tesseract or a cloud OCR provider.

### OCR Images to PDF

- Upload images.
- Run OCR.
- Produce searchable PDF.

## Workflow Features

### Batch Processing

- Upload multiple files for the same operation.
- Apply one operation to all files.
- Download results as ZIP.

### Job Queue

- Create background jobs for long operations.
- Poll job status.
- Cancel queued or running jobs when possible.
- Download result after completion.

### Recent Jobs

- Show recent operations in the current browser session.
- Allow re-download while temporary result is still available.
- Avoid persistent storage in the first release.

### Presets

- Save common options in browser local storage.
- Examples:
  - preferred compression level
  - default image-to-PDF page size
  - default watermark style

## Frontend Features

### Tool Dashboard

- Show all available utilities.
- Group tools by category.
- Mark experimental or unavailable tools clearly.
- Provide search/filter for tools.

### Upload Experience

- Drag-and-drop upload.
- File picker fallback.
- File validation before upload.
- File list with size and type.
- Remove selected files.
- Reorder files where order matters.

### Page Range Input

- Accept syntax like `1,3,5-8`.
- Validate range format.
- Show helpful validation errors.
- Reject pages outside document bounds when page count is known.

### PDF Preview

- Show page thumbnails for visual tools.
- Support page selection.
- Support zoom for preview.
- Use preview only where it improves the workflow.

### Result Handling

- Show processing state.
- Show success state.
- Download generated file.
- Show result size when available.
- Show clear errors for validation and processing failures.

### Responsive UI

- Work on desktop, tablet, and mobile.
- Keep upload and option controls usable on small screens.
- Avoid layouts that require horizontal scrolling.

## REST API Features

### File Upload Endpoints

- Accept `multipart/form-data`.
- Validate content type and file signature.
- Enforce file size limits.
- Enforce file count limits.

### File Download Responses

- Return PDFs with `application/pdf`.
- Return ZIP files with `application/zip`.
- Set `Content-Disposition` with safe generated filenames.

### Structured Errors

- Return stable error codes.
- Return human-readable messages.
- Include optional details for field-level validation.

### OpenAPI Documentation

- Expose generated OpenAPI schema.
- Keep endpoint request and response shapes documented.
- Use examples for common operations.

### Job Status API

- Create job.
- Check job status.
- Download job result.
- Delete job result.

## Admin and Operational Features

### Temporary File Cleanup

- Store uploads and generated outputs in temporary storage.
- Delete files after request completion for synchronous operations.
- Expire job files after a configured time.

### Configurable Limits

- Maximum upload size.
- Maximum number of files.
- Maximum page count.
- Maximum job runtime.
- Temporary file retention period.

### Logging

- Log operation type.
- Log success or failure.
- Log duration and output size.
- Avoid logging original file contents or sensitive metadata.

### Metrics

- Count operations by type.
- Track processing duration.
- Track error rates.
- Track file size distribution.

## First Release Scope

The first release should focus on a complete vertical slice:

- Tool dashboard.
- Upload component.
- Metadata viewer.
- Merge PDFs.
- Split PDF.
- Extract pages.
- Rotate pages.
- Shared error handling.
- Direct file download.
- REST API docs.
- Backend tests for page ranges and core PDF outputs.

## Later Release Scope

Add these after the first release is stable:

- Compress PDF.
- Images to PDF.
- PDF to images.
- Extract text.
- Reorder pages with thumbnails.
- Delete pages.
- Watermark.
- Password protect and unlock.
- Background job queue.
- OCR.
- Redaction.
