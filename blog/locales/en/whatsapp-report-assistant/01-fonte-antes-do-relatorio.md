Every month I repeated the same job: exporting a conversation, gathering photos and captions, and working out which service request each update belonged to. That routine gave me the idea for the Runavolt ticketing platform.

## Preserve the source before analysis

The collector archives the source before sending text for analysis. Messages, media and context each serve a different purpose. Once a record is linked to a ticket, I can go back to the original submission and check where each piece of information came from.

Local AI helps interpret text. A photo records what was photographed, and a test records what was measured. The team still decides whether the work is complete. An update can add context while the ticket remains pending.

## The queue is part of the product

If the computer restarts mid-task, the collector needs to know what it processed, what remains pending and which confirmations already exist. Persisting that state in SQLite lets it resume after a restart. It also helps distinguish temporary unavailability from missing information.

This part of the product delivers an auditable history for preparing the report. Someone who understands the service request still reviews the document. The [demo](https://leodah20.github.io/runavolt-blog-publico/en/demonstracao/) shows the workflow with fictional data.
