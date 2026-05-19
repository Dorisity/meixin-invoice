import { runExec } from './index.js'

export function createTables() {
  runExec(`
    CREATE TABLE IF NOT EXISTS suppliers (
      id TEXT PRIMARY KEY,
      code TEXT NOT NULL,
      name_zh TEXT NOT NULL,
      name_en TEXT NOT NULL,
      tax_id TEXT NOT NULL,
      alias TEXT DEFAULT '',
      template_id TEXT,
      template_name_zh TEXT,
      template_name_en TEXT,
      status TEXT NOT NULL DEFAULT 'active',
      last_sync_at TEXT NOT NULL,
      market TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS invoice_templates (
      id TEXT PRIMARY KEY,
      name_zh TEXT NOT NULL,
      name_en TEXT NOT NULL,
      supplier_id TEXT,
      supplier_name_zh TEXT,
      supplier_name_en TEXT,
      version TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS template_field_mappings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      template_id TEXT NOT NULL,
      invoice_field_zh TEXT NOT NULL,
      invoice_field_en TEXT NOT NULL,
      system_field_zh TEXT NOT NULL,
      system_field_en TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS invoices (
      id TEXT PRIMARY KEY,
      invoice_no TEXT NOT NULL,
      supplier_name TEXT NOT NULL,
      supplier_name_en TEXT NOT NULL,
      amount REAL NOT NULL,
      currency TEXT NOT NULL,
      status TEXT NOT NULL,
      invoice_date TEXT NOT NULL,
      submitted_at TEXT NOT NULL,
      tax_amount REAL DEFAULT 0,
      supplier_tax_id TEXT DEFAULT '',
      po_no TEXT DEFAULT '',
      market TEXT NOT NULL,
      classify_type TEXT,
      ai_guess TEXT,
      confidence REAL,
      suspect_reason_zh TEXT,
      suspect_reason_en TEXT,
      field_confidences TEXT DEFAULT '[]',
      correction_status TEXT,
      match_scene TEXT,
      grn_no TEXT DEFAULT '',
      difference_types TEXT DEFAULT '[]',
      difference_summary TEXT DEFAULT '',
      match_status TEXT,
      exception_type TEXT,
      applicant TEXT,
      applicant_en TEXT,
      applied_at TEXT,
      reason TEXT DEFAULT '',
      posted_date TEXT,
      paid_date TEXT,
      failed_at TEXT,
      error_type TEXT,
      error_detail TEXT DEFAULT '',
      retry_count INTEGER DEFAULT 0,
      d365_response TEXT DEFAULT '',
      suggested_store TEXT,
      suggested_store_en TEXT,
      suggested_account TEXT,
      suggested_account_en TEXT
    );

    CREATE TABLE IF NOT EXISTS invoice_line_items (
      id TEXT PRIMARY KEY,
      invoice_id TEXT NOT NULL,
      name TEXT NOT NULL,
      name_en TEXT NOT NULL,
      quantity REAL NOT NULL,
      unit_price REAL NOT NULL,
      amount REAL NOT NULL,
      tax_rate REAL NOT NULL,
      confidence REAL DEFAULT 0,
      field_confidences TEXT DEFAULT '[]'
    );

    CREATE TABLE IF NOT EXISTS match_rule_configs (
      id TEXT PRIMARY KEY,
      market TEXT NOT NULL UNIQUE,
      match_fields TEXT NOT NULL DEFAULT '[]',
      price_tolerance REAL NOT NULL,
      quantity_tolerance REAL NOT NULL,
      amount_tolerance REAL NOT NULL,
      auto_match_threshold REAL NOT NULL
    );

    CREATE TABLE IF NOT EXISTS market_rules (
      id TEXT PRIMARY KEY,
      market TEXT NOT NULL UNIQUE,
      currency TEXT NOT NULL,
      tax_rate REAL NOT NULL,
      date_format TEXT NOT NULL,
      special_requirement_zh TEXT DEFAULT '',
      special_requirement_en TEXT DEFAULT '',
      required_fields TEXT NOT NULL DEFAULT '[]'
    );

    CREATE TABLE IF NOT EXISTS system_users (
      id TEXT PRIMARY KEY,
      username TEXT NOT NULL UNIQUE,
      name_zh TEXT NOT NULL,
      name_en TEXT NOT NULL,
      department_zh TEXT NOT NULL,
      department_en TEXT NOT NULL,
      email TEXT NOT NULL,
      roles TEXT NOT NULL DEFAULT '[]',
      data_permission_zh TEXT DEFAULT '',
      data_permission_en TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'active'
    );

    CREATE TABLE IF NOT EXISTS risk_control_config (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      auto_post_threshold REAL NOT NULL,
      high_risk_approval_threshold REAL NOT NULL,
      credit_note_threshold REAL NOT NULL,
      confidence_threshold REAL NOT NULL,
      sample_audit_rate REAL NOT NULL
    );

    CREATE TABLE IF NOT EXISTS data_sources (
      id TEXT PRIMARY KEY,
      name_zh TEXT NOT NULL,
      name_en TEXT NOT NULL,
      type TEXT NOT NULL,
      path TEXT NOT NULL,
      market TEXT NOT NULL,
      frequency TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'active'
    );

    CREATE TABLE IF NOT EXISTS exception_routes (
      id TEXT PRIMARY KEY,
      exception_type_zh TEXT NOT NULL,
      exception_type_en TEXT NOT NULL,
      target_queue_zh TEXT NOT NULL,
      target_queue_en TEXT NOT NULL,
      requires_approval INTEGER NOT NULL DEFAULT 0,
      enabled INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS integration_services (
      id TEXT PRIMARY KEY,
      service_name_zh TEXT NOT NULL,
      service_name_en TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'normal',
      success_rate REAL NOT NULL,
      avg_response_time REAL NOT NULL,
      fail_count INTEGER NOT NULL DEFAULT 0,
      last_checked_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS failed_queue_items (
      id TEXT PRIMARY KEY,
      invoice_no TEXT NOT NULL,
      failed_at TEXT NOT NULL,
      error_code TEXT NOT NULL,
      error_message_zh TEXT NOT NULL,
      error_message_en TEXT NOT NULL,
      retry_count INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS sla_rules (
      id TEXT PRIMARY KEY,
      exception_type_zh TEXT NOT NULL,
      exception_type_en TEXT NOT NULL,
      target_hours REAL NOT NULL,
      warning_hours REAL NOT NULL,
      reminder_method TEXT NOT NULL,
      escalation_enabled INTEGER NOT NULL DEFAULT 0,
      escalation_target_zh TEXT DEFAULT '',
      escalation_target_en TEXT DEFAULT '',
      enabled INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS sla_records (
      id TEXT PRIMARY KEY,
      invoice_no TEXT NOT NULL,
      exception_type_zh TEXT NOT NULL,
      exception_type_en TEXT NOT NULL,
      assigned_to_zh TEXT NOT NULL,
      assigned_to_en TEXT NOT NULL,
      received_at TEXT NOT NULL,
      deadline_at TEXT NOT NULL,
      completed_at TEXT,
      status TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS review_records (
      id TEXT PRIMARY KEY,
      invoice_no TEXT NOT NULL,
      field_name_zh TEXT NOT NULL,
      field_name_en TEXT NOT NULL,
      ocr_original TEXT NOT NULL,
      manual_correction TEXT NOT NULL,
      corrected_by_zh TEXT NOT NULL,
      corrected_by_en TEXT NOT NULL,
      corrected_at TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      supplier_name_zh TEXT NOT NULL,
      supplier_name_en TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS knowledge_versions (
      id TEXT PRIMARY KEY,
      version TEXT NOT NULL,
      released_at TEXT NOT NULL,
      sample_count INTEGER NOT NULL,
      accuracy REAL NOT NULL,
      released_by_zh TEXT NOT NULL,
      released_by_en TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'history',
      sample_breakdown TEXT NOT NULL DEFAULT '[]',
      accuracy_details TEXT NOT NULL DEFAULT '[]'
    );

    CREATE TABLE IF NOT EXISTS training_jobs (
      id TEXT PRIMARY KEY,
      dataset_zh TEXT NOT NULL,
      dataset_en TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'idle',
      progress REAL NOT NULL DEFAULT 0,
      old_accuracy REAL NOT NULL,
      new_accuracy REAL,
      started_at TEXT,
      completed_at TEXT,
      sample_count INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS chat_messages (
      id TEXT PRIMARY KEY,
      role TEXT NOT NULL,
      content_zh TEXT NOT NULL,
      content_en TEXT NOT NULL,
      timestamp TEXT NOT NULL,
      config_preview TEXT
    );

    CREATE TABLE IF NOT EXISTS audit_logs (
      id TEXT PRIMARY KEY,
      timestamp TEXT NOT NULL,
      user_zh TEXT NOT NULL,
      user_en TEXT NOT NULL,
      action_type TEXT NOT NULL,
      object_type TEXT NOT NULL,
      object_id TEXT NOT NULL,
      detail TEXT NOT NULL,
      detail_en TEXT NOT NULL,
      ip_address TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS soa_summaries (
      id TEXT PRIMARY KEY,
      supplier_name TEXT NOT NULL,
      supplier_name_en TEXT NOT NULL,
      period TEXT NOT NULL,
      system_total REAL NOT NULL,
      soa_total REAL NOT NULL,
      difference REAL NOT NULL,
      currency TEXT NOT NULL,
      status TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS soa_diff_details (
      id TEXT PRIMARY KEY,
      soa_summary_id TEXT NOT NULL,
      invoice_no TEXT NOT NULL,
      soa_amount REAL NOT NULL,
      platform_amount REAL NOT NULL,
      diff_amount REAL NOT NULL,
      currency TEXT NOT NULL,
      diff_type TEXT NOT NULL,
      linked_invoice_id TEXT,
      linked_invoice_status TEXT,
      invoice_date TEXT NOT NULL,
      soa_date TEXT NOT NULL,
      is_unpaid INTEGER NOT NULL DEFAULT 0
    );
  `)
}
