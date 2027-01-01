export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      announcements: {
        Row: {
          body: string
          created_at: string
          created_by: string | null
          id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          created_by?: string | null
          id?: string
          title: string
        }
        Update: {
          body?: string
          created_at?: string
          created_by?: string | null
          id?: string
          title?: string
        }
        Relationships: []
      }
      audit_log: {
        Row: {
          action: string
          created_at: string
          entity: string
          entity_id: string | null
          id: string
          new_value: Json | null
          previous_value: Json | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          entity: string
          entity_id?: string | null
          id?: string
          new_value?: Json | null
          previous_value?: Json | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          entity?: string
          entity_id?: string | null
          id?: string
          new_value?: Json | null
          previous_value?: Json | null
          user_id?: string | null
        }
        Relationships: []
      }
      central_stocktake_lines: {
        Row: {
          counted_quantity: number | null
          difference: number | null
          expected_quantity: number
          id: string
          item_id: string
          stocktake_id: string
          updated_at: string
          variance_reason: string | null
        }
        ComputedFields: never
        Insert: {
          counted_quantity?: number | null
          difference?: never
          expected_quantity: number
          id?: string
          item_id: string
          stocktake_id: string
          updated_at?: string
          variance_reason?: string | null
        }
        Update: {
          counted_quantity?: number | null
          difference?: never
          expected_quantity?: number
          id?: string
          item_id?: string
          stocktake_id?: string
          updated_at?: string
          variance_reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "central_stocktake_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "central_stocktake_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "central_stocktake_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "central_stocktake_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_inventory_movement_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "central_stocktake_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "central_stocktake_lines_stocktake_id_fkey"
            columns: ["stocktake_id"]
            isOneToOne: false
            referencedRelation: "central_stocktakes"
            referencedColumns: ["id"]
          },
        ]
      }
      central_stocktakes: {
        Row: {
          client_reference_id: string
          count_number: string
          counted_at: string | null
          created_at: string
          created_by: string | null
          id: string
          late_entry_reason: string | null
          later_count_override_authorised: boolean
          location_id: string
          notes: string | null
          rejection_reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          scope: string
          status: string
          submitted_at: string | null
          submitted_by: string | null
        }
        ComputedFields: never
        Insert: {
          client_reference_id: string
          count_number?: string
          counted_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          late_entry_reason?: string | null
          later_count_override_authorised?: boolean
          location_id: string
          notes?: string | null
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          scope: string
          status?: string
          submitted_at?: string | null
          submitted_by?: string | null
        }
        Update: {
          client_reference_id?: string
          count_number?: string
          counted_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          late_entry_reason?: string | null
          later_count_override_authorised?: boolean
          location_id?: string
          notes?: string | null
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          scope?: string
          status?: string
          submitted_at?: string | null
          submitted_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "central_stocktakes_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "central_stocktakes_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "central_stocktakes_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["location_id"]
          },
          {
            foreignKeyName: "central_stocktakes_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "central_stocktakes_submitted_by_fkey"
            columns: ["submitted_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          address: string | null
          contact_name: string | null
          created_at: string
          email: string | null
          id: string
          is_active: boolean
          name: string
          notes: string | null
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          contact_name?: string | null
          created_at?: string
          email?: string | null
          id?: string
          is_active?: boolean
          name: string
          notes?: string | null
          phone?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          contact_name?: string | null
          created_at?: string
          email?: string | null
          id?: string
          is_active?: boolean
          name?: string
          notes?: string | null
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      customers: {
        Row: {
          address: string | null
          code: string | null
          contact_name: string | null
          created_at: string
          email: string | null
          id: string
          is_active: boolean
          name: string
          notes: string | null
          phone: string | null
          type: Database["public"]["Enums"]["customer_type"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          code?: string | null
          contact_name?: string | null
          created_at?: string
          email?: string | null
          id?: string
          is_active?: boolean
          name: string
          notes?: string | null
          phone?: string | null
          type?: Database["public"]["Enums"]["customer_type"]
          updated_at?: string
        }
        Update: {
          address?: string | null
          code?: string | null
          contact_name?: string | null
          created_at?: string
          email?: string | null
          id?: string
          is_active?: boolean
          name?: string
          notes?: string | null
          phone?: string | null
          type?: Database["public"]["Enums"]["customer_type"]
          updated_at?: string
        }
        Relationships: []
      }
      dispatch_lines: {
        Row: {
          created_at: string
          dispatch_id: string
          id: string
          item_id: string
          linked_stocktake_id: string | null
          notes: string | null
          quantity_dispatched: number
          quantity_returned: number
          stock_effect: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dispatch_id: string
          id?: string
          item_id: string
          linked_stocktake_id?: string | null
          notes?: string | null
          quantity_dispatched: number
          quantity_returned?: number
          stock_effect?: string
        }
        Update: {
          created_at?: string
          dispatch_id?: string
          id?: string
          item_id?: string
          linked_stocktake_id?: string | null
          notes?: string | null
          quantity_dispatched?: number
          quantity_returned?: number
          stock_effect?: string
        }
        Relationships: [
          {
            foreignKeyName: "dispatch_lines_dispatch_id_fkey"
            columns: ["dispatch_id"]
            isOneToOne: false
            referencedRelation: "dispatches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatch_lines_dispatch_id_fkey"
            columns: ["dispatch_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["dispatch_id"]
          },
          {
            foreignKeyName: "dispatch_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatch_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "dispatch_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "dispatch_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_inventory_movement_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "dispatch_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "dispatch_lines_linked_stocktake_id_fkey"
            columns: ["linked_stocktake_id"]
            isOneToOne: false
            referencedRelation: "central_stocktakes"
            referencedColumns: ["id"]
          },
        ]
      }
      dispatch_return_lines: {
        Row: {
          dispatch_line_id: string
          id: string
          item_id: string
          quantity_accepted: number
          quantity_rejected: number
          quantity_returned: number
          return_id: string
        }
        ComputedFields: never
        Insert: {
          dispatch_line_id: string
          id?: string
          item_id: string
          quantity_accepted: number
          quantity_rejected: number
          quantity_returned: number
          return_id: string
        }
        Update: {
          dispatch_line_id?: string
          id?: string
          item_id?: string
          quantity_accepted?: number
          quantity_rejected?: number
          quantity_returned?: number
          return_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dispatch_return_lines_dispatch_line_id_fkey"
            columns: ["dispatch_line_id"]
            isOneToOne: false
            referencedRelation: "dispatch_lines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatch_return_lines_dispatch_line_id_fkey"
            columns: ["dispatch_line_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["dispatch_line_id"]
          },
          {
            foreignKeyName: "dispatch_return_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatch_return_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "dispatch_return_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "dispatch_return_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_inventory_movement_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "dispatch_return_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "dispatch_return_lines_return_id_fkey"
            columns: ["return_id"]
            isOneToOne: false
            referencedRelation: "dispatch_returns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatch_return_lines_return_id_fkey"
            columns: ["return_id"]
            isOneToOne: false
            referencedRelation: "v_dispatch_return_report"
            referencedColumns: ["return_id"]
          },
        ]
      }
      dispatch_returns: {
        Row: {
          client_reference_id: string
          condition_notes: string | null
          dispatch_id: string
          id: string
          late_entry_reason: string | null
          reason: string
          recorded_at: string
          recorded_by: string | null
          return_number: string
          returned_at: string | null
        }
        ComputedFields: never
        Insert: {
          client_reference_id: string
          condition_notes?: string | null
          dispatch_id: string
          id?: string
          late_entry_reason?: string | null
          reason: string
          recorded_at?: string
          recorded_by?: string | null
          return_number?: string
          returned_at?: string | null
        }
        Update: {
          client_reference_id?: string
          condition_notes?: string | null
          dispatch_id?: string
          id?: string
          late_entry_reason?: string | null
          reason?: string
          recorded_at?: string
          recorded_by?: string | null
          return_number?: string
          returned_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dispatch_returns_dispatch_id_fkey"
            columns: ["dispatch_id"]
            isOneToOne: false
            referencedRelation: "dispatches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatch_returns_dispatch_id_fkey"
            columns: ["dispatch_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["dispatch_id"]
          },
          {
            foreignKeyName: "dispatch_returns_recorded_by_fkey"
            columns: ["recorded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      dispatches: {
        Row: {
          charge_mode: string | null
          client_id: string | null
          client_reference_id: string | null
          created_at: string
          destination_location_id: string | null
          dispatched_at: string
          dispatched_by: string | null
          id: string
          invoice_number: string | null
          invoice_url: string | null
          late_entry_reason: string | null
          notes: string | null
          received_at: string | null
          received_by: string | null
          reference: string
          replenishment_request_id: string | null
          sales_channel_id: string | null
          shop_id: string | null
          source_location_id: string | null
          status: Database["public"]["Enums"]["dispatch_status"]
          stocktake_treatment: string | null
          updated_at: string
          vehicle: string | null
        }
        ComputedFields: never
        Insert: {
          charge_mode?: string | null
          client_id?: string | null
          client_reference_id?: string | null
          created_at?: string
          destination_location_id?: string | null
          dispatched_at?: string
          dispatched_by?: string | null
          id?: string
          invoice_number?: string | null
          invoice_url?: string | null
          late_entry_reason?: string | null
          notes?: string | null
          received_at?: string | null
          received_by?: string | null
          reference: string
          replenishment_request_id?: string | null
          sales_channel_id?: string | null
          shop_id?: string | null
          source_location_id?: string | null
          status?: Database["public"]["Enums"]["dispatch_status"]
          stocktake_treatment?: string | null
          updated_at?: string
          vehicle?: string | null
        }
        Update: {
          charge_mode?: string | null
          client_id?: string | null
          client_reference_id?: string | null
          created_at?: string
          destination_location_id?: string | null
          dispatched_at?: string
          dispatched_by?: string | null
          id?: string
          invoice_number?: string | null
          invoice_url?: string | null
          late_entry_reason?: string | null
          notes?: string | null
          received_at?: string | null
          received_by?: string | null
          reference?: string
          replenishment_request_id?: string | null
          sales_channel_id?: string | null
          shop_id?: string | null
          source_location_id?: string | null
          status?: Database["public"]["Enums"]["dispatch_status"]
          stocktake_treatment?: string | null
          updated_at?: string
          vehicle?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dispatches_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatches_destination_location_id_fkey"
            columns: ["destination_location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatches_destination_location_id_fkey"
            columns: ["destination_location_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["location_id"]
          },
          {
            foreignKeyName: "dispatches_dispatched_by_fkey"
            columns: ["dispatched_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatches_received_by_fkey"
            columns: ["received_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatches_replenishment_request_id_fkey"
            columns: ["replenishment_request_id"]
            isOneToOne: false
            referencedRelation: "stock_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatches_sales_channel_id_fkey"
            columns: ["sales_channel_id"]
            isOneToOne: false
            referencedRelation: "sales_channels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatches_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "shops"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatches_source_location_id_fkey"
            columns: ["source_location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatches_source_location_id_fkey"
            columns: ["source_location_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["location_id"]
          },
        ]
      }
      go_live_reset_archives: {
        Row: {
          created_at: string
          id: string
          reset_key: string
          snapshot: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          reset_key: string
          snapshot: NonNullable<Json>
        }
        Update: {
          created_at?: string
          id?: string
          reset_key?: string
          snapshot?: NonNullable<Json>
        }
        Relationships: []
      }
      inventory_batches: {
        Row: {
          batch_number: string
          expiry_date: string | null
          id: string
          item_id: string
          quantity: number
          received_at: string
        }
        ComputedFields: never
        Insert: {
          batch_number: string
          expiry_date?: string | null
          id?: string
          item_id: string
          quantity?: number
          received_at?: string
        }
        Update: {
          batch_number?: string
          expiry_date?: string | null
          id?: string
          item_id?: string
          quantity?: number
          received_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inventory_batches_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_batches_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "inventory_batches_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "inventory_batches_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_inventory_movement_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "inventory_batches_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_item_stock"
            referencedColumns: ["item_id"]
          },
        ]
      }
      inventory_items: {
        Row: {
          aliases: string[] | null
          category: Database["public"]["Enums"]["inventory_category"]
          created_at: string
          default_location_id: string | null
          deleted_at: string | null
          deleted_by: string | null
          deletion_reason: string | null
          id: string
          import_notes: string | null
          is_active: boolean
          item_id: string | null
          location: string | null
          min_level: number
          name: string
          notes: string | null
          purchase_cost: number | null
          quantity: number
          reorder_level: number
          sku: string
          standard_cost: number | null
          status: string
          subcategory: string | null
          supplier_id: string | null
          unit: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aliases?: string[] | null
          category: Database["public"]["Enums"]["inventory_category"]
          created_at?: string
          default_location_id?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          deletion_reason?: string | null
          id?: string
          import_notes?: string | null
          is_active?: boolean
          item_id?: string | null
          location?: string | null
          min_level?: number
          name: string
          notes?: string | null
          purchase_cost?: number | null
          quantity?: number
          reorder_level?: number
          sku: string
          standard_cost?: number | null
          status?: string
          subcategory?: string | null
          supplier_id?: string | null
          unit?: string
          updated_at?: string
        }
        Update: {
          aliases?: string[] | null
          category?: Database["public"]["Enums"]["inventory_category"]
          created_at?: string
          default_location_id?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          deletion_reason?: string | null
          id?: string
          import_notes?: string | null
          is_active?: boolean
          item_id?: string | null
          location?: string | null
          min_level?: number
          name?: string
          notes?: string | null
          purchase_cost?: number | null
          quantity?: number
          reorder_level?: number
          sku?: string
          standard_cost?: number | null
          status?: string
          subcategory?: string | null
          supplier_id?: string | null
          unit?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inventory_items_default_location_id_fkey"
            columns: ["default_location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_items_default_location_id_fkey"
            columns: ["default_location_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["location_id"]
          },
          {
            foreignKeyName: "inventory_items_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_movements: {
        Row: {
          batch_id: string | null
          client_reference_id: string | null
          created_at: string
          dispatch_id: string | null
          from_client_id: string | null
          from_shop_id: string | null
          id: string
          item_id: string
          location_id: string | null
          occurred_at: string | null
          performed_by: string | null
          quantity: number
          reason: string | null
          related_production_batch: string | null
          source: string | null
          to_client_id: string | null
          to_shop_id: string | null
          type: Database["public"]["Enums"]["movement_type"]
        }
        ComputedFields: never
        Insert: {
          batch_id?: string | null
          client_reference_id?: string | null
          created_at?: string
          dispatch_id?: string | null
          from_client_id?: string | null
          from_shop_id?: string | null
          id?: string
          item_id: string
          location_id?: string | null
          occurred_at?: string | null
          performed_by?: string | null
          quantity: number
          reason?: string | null
          related_production_batch?: string | null
          source?: string | null
          to_client_id?: string | null
          to_shop_id?: string | null
          type: Database["public"]["Enums"]["movement_type"]
        }
        Update: {
          batch_id?: string | null
          client_reference_id?: string | null
          created_at?: string
          dispatch_id?: string | null
          from_client_id?: string | null
          from_shop_id?: string | null
          id?: string
          item_id?: string
          location_id?: string | null
          occurred_at?: string | null
          performed_by?: string | null
          quantity?: number
          reason?: string | null
          related_production_batch?: string | null
          source?: string | null
          to_client_id?: string | null
          to_shop_id?: string | null
          type?: Database["public"]["Enums"]["movement_type"]
        }
        Relationships: [
          {
            foreignKeyName: "inventory_movements_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "inventory_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_movements_dispatch_id_fkey"
            columns: ["dispatch_id"]
            isOneToOne: false
            referencedRelation: "dispatches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_movements_dispatch_id_fkey"
            columns: ["dispatch_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["dispatch_id"]
          },
          {
            foreignKeyName: "inventory_movements_from_client_id_fkey"
            columns: ["from_client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_movements_from_shop_id_fkey"
            columns: ["from_shop_id"]
            isOneToOne: false
            referencedRelation: "shops"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_movements_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_movements_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "inventory_movements_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "inventory_movements_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_inventory_movement_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "inventory_movements_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "inventory_movements_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_movements_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["location_id"]
          },
          {
            foreignKeyName: "inventory_movements_to_client_id_fkey"
            columns: ["to_client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_movements_to_shop_id_fkey"
            columns: ["to_shop_id"]
            isOneToOne: false
            referencedRelation: "shops"
            referencedColumns: ["id"]
          },
        ]
      }
      locations: {
        Row: {
          created_at: string
          id: string
          is_default: boolean
          location_id: string
          location_type: string | null
          name: string
          notes: string | null
          shop_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_default?: boolean
          location_id: string
          location_type?: string | null
          name: string
          notes?: string | null
          shop_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_default?: boolean
          location_id?: string
          location_type?: string | null
          name?: string
          notes?: string | null
          shop_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "locations_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "shops"
            referencedColumns: ["id"]
          },
        ]
      }
      management_briefing_deliveries: {
        Row: {
          created_at: string
          id: string
          inbound_message_id: string | null
          last_error: string | null
          provider_message_id: string | null
          recipient_user_id: string
          report_date: string
          sent_at: string | null
          status: string
          trigger_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          inbound_message_id?: string | null
          last_error?: string | null
          provider_message_id?: string | null
          recipient_user_id: string
          report_date: string
          sent_at?: string | null
          status?: string
          trigger_type: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          inbound_message_id?: string | null
          last_error?: string | null
          provider_message_id?: string | null
          recipient_user_id?: string
          report_date?: string
          sent_at?: string | null
          status?: string
          trigger_type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "management_briefing_deliveries_recipient_user_id_fkey"
            columns: ["recipient_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      management_briefing_pilot: {
        Row: {
          consented_at: string | null
          enabled: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          consented_at?: string | null
          enabled?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          consented_at?: string | null
          enabled?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "management_briefing_pilot_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          level: Database["public"]["Enums"]["notification_level"]
          link: string | null
          notification_key: string | null
          read_at: string | null
          resolved_at: string | null
          title: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          level?: Database["public"]["Enums"]["notification_level"]
          link?: string | null
          notification_key?: string | null
          read_at?: string | null
          resolved_at?: string | null
          title: string
          user_id?: string | null
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          level?: Database["public"]["Enums"]["notification_level"]
          link?: string | null
          notification_key?: string | null
          read_at?: string | null
          resolved_at?: string | null
          title?: string
          user_id?: string | null
        }
        Relationships: []
      }
      operational_feature_flags: {
        Row: {
          enabled: boolean
          feature_key: string
          reason: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          enabled?: boolean
          feature_key: string
          reason?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          enabled?: boolean
          feature_key?: string
          reason?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "operational_feature_flags_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      production_batches: {
        Row: {
          batch_number: string
          created_at: string
          id: string
          late_entry_reason: string | null
          output_linked_stocktake_id: string | null
          output_stock_effect: string
          packaging_exception_reason: string | null
          packaging_setup_id: string | null
          packaging_setup_missing: boolean
          produced_at: string
          product_item_id: string
          qc_notes: string | null
          quantity_produced: number
          staff_id: string | null
          status: Database["public"]["Enums"]["batch_status"]
          stocktake_treatment: string | null
        }
        ComputedFields: never
        Insert: {
          batch_number: string
          created_at?: string
          id?: string
          late_entry_reason?: string | null
          output_linked_stocktake_id?: string | null
          output_stock_effect?: string
          packaging_exception_reason?: string | null
          packaging_setup_id?: string | null
          packaging_setup_missing?: boolean
          produced_at?: string
          product_item_id: string
          qc_notes?: string | null
          quantity_produced: number
          staff_id?: string | null
          status?: Database["public"]["Enums"]["batch_status"]
          stocktake_treatment?: string | null
        }
        Update: {
          batch_number?: string
          created_at?: string
          id?: string
          late_entry_reason?: string | null
          output_linked_stocktake_id?: string | null
          output_stock_effect?: string
          packaging_exception_reason?: string | null
          packaging_setup_id?: string | null
          packaging_setup_missing?: boolean
          produced_at?: string
          product_item_id?: string
          qc_notes?: string | null
          quantity_produced?: number
          staff_id?: string | null
          status?: Database["public"]["Enums"]["batch_status"]
          stocktake_treatment?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "production_batches_output_linked_stocktake_id_fkey"
            columns: ["output_linked_stocktake_id"]
            isOneToOne: false
            referencedRelation: "central_stocktakes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_batches_packaging_setup_id_fkey"
            columns: ["packaging_setup_id"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_batches_product_item_id_fkey"
            columns: ["product_item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_batches_product_item_id_fkey"
            columns: ["product_item_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "production_batches_product_item_id_fkey"
            columns: ["product_item_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "production_batches_product_item_id_fkey"
            columns: ["product_item_id"]
            isOneToOne: false
            referencedRelation: "v_inventory_movement_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "production_batches_product_item_id_fkey"
            columns: ["product_item_id"]
            isOneToOne: false
            referencedRelation: "v_item_stock"
            referencedColumns: ["item_id"]
          },
        ]
      }
      production_consumption: {
        Row: {
          expected_quantity: number | null
          id: string
          item_id: string
          linked_stocktake_id: string | null
          production_batch_id: string
          quantity_used: number
          stock_effect: string
          variance_reason: string | null
          waste_quantity: number
        }
        ComputedFields: never
        Insert: {
          expected_quantity?: number | null
          id?: string
          item_id: string
          linked_stocktake_id?: string | null
          production_batch_id: string
          quantity_used: number
          stock_effect?: string
          variance_reason?: string | null
          waste_quantity?: number
        }
        Update: {
          expected_quantity?: number | null
          id?: string
          item_id?: string
          linked_stocktake_id?: string | null
          production_batch_id?: string
          quantity_used?: number
          stock_effect?: string
          variance_reason?: string | null
          waste_quantity?: number
        }
        Relationships: [
          {
            foreignKeyName: "production_consumption_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_consumption_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "production_consumption_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "production_consumption_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_inventory_movement_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "production_consumption_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "production_consumption_linked_stocktake_id_fkey"
            columns: ["linked_stocktake_id"]
            isOneToOne: false
            referencedRelation: "central_stocktakes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_consumption_production_batch_id_fkey"
            columns: ["production_batch_id"]
            isOneToOne: false
            referencedRelation: "production_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_consumption_production_batch_id_fkey"
            columns: ["production_batch_id"]
            isOneToOne: false
            referencedRelation: "v_production_report"
            referencedColumns: ["batch_id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          department: string | null
          email: string
          full_name: string | null
          id: string
          is_active: boolean
          phone: string | null
          shop_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          department?: string | null
          email: string
          full_name?: string | null
          id: string
          is_active?: boolean
          phone?: string | null
          shop_id?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          department?: string | null
          email?: string
          full_name?: string | null
          id?: string
          is_active?: boolean
          phone?: string | null
          shop_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "shops"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_discrepancies: {
        Row: {
          discrepancy_type: string
          id: string
          notes: string
          purchase_order_id: string
          purchase_order_item_id: string
          purchase_receipt_id: string
          quantity: number
          reported_at: string
          reported_by: string | null
          resolution_notes: string | null
          resolved_at: string | null
          resolved_by: string | null
          severity: string
          status: string
        }
        ComputedFields: never
        Insert: {
          discrepancy_type: string
          id?: string
          notes: string
          purchase_order_id: string
          purchase_order_item_id: string
          purchase_receipt_id: string
          quantity: number
          reported_at?: string
          reported_by?: string | null
          resolution_notes?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          severity?: string
          status?: string
        }
        Update: {
          discrepancy_type?: string
          id?: string
          notes?: string
          purchase_order_id?: string
          purchase_order_item_id?: string
          purchase_receipt_id?: string
          quantity?: number
          reported_at?: string
          reported_by?: string | null
          resolution_notes?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          severity?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchase_discrepancies_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_discrepancies_purchase_order_item_id_fkey"
            columns: ["purchase_order_item_id"]
            isOneToOne: false
            referencedRelation: "purchase_order_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_discrepancies_purchase_receipt_id_fkey"
            columns: ["purchase_receipt_id"]
            isOneToOne: false
            referencedRelation: "purchase_receipts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_discrepancies_reported_by_fkey"
            columns: ["reported_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_discrepancies_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_needs: {
        Row: {
          available_stock_snapshot: number
          client_reference_id: string | null
          created_at: string
          created_by: string | null
          id: string
          in_transit_snapshot: number
          is_automatic: boolean
          item_id: string
          location_id: string
          need_number: string
          observation_late_entry_reason: string | null
          observed_at: string | null
          policy_id: string | null
          priority: string
          reason: string | null
          requested_quantity: number
          required_date: string | null
          resolution_notes: string | null
          resolved_at: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          source: string
          source_location_id: string | null
          source_type: string
          status: string
          stock_recovered_at: string | null
          suggested_quantity: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          available_stock_snapshot?: number
          client_reference_id?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          in_transit_snapshot?: number
          is_automatic?: boolean
          item_id: string
          location_id: string
          need_number?: string
          observation_late_entry_reason?: string | null
          observed_at?: string | null
          policy_id?: string | null
          priority?: string
          reason?: string | null
          requested_quantity: number
          required_date?: string | null
          resolution_notes?: string | null
          resolved_at?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          source?: string
          source_location_id?: string | null
          source_type: string
          status?: string
          stock_recovered_at?: string | null
          suggested_quantity: number
          updated_at?: string
        }
        Update: {
          available_stock_snapshot?: number
          client_reference_id?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          in_transit_snapshot?: number
          is_automatic?: boolean
          item_id?: string
          location_id?: string
          need_number?: string
          observation_late_entry_reason?: string | null
          observed_at?: string | null
          policy_id?: string | null
          priority?: string
          reason?: string | null
          requested_quantity?: number
          required_date?: string | null
          resolution_notes?: string | null
          resolved_at?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          source?: string
          source_location_id?: string | null
          source_type?: string
          status?: string
          stock_recovered_at?: string | null
          suggested_quantity?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchase_needs_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_needs_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_needs_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "purchase_needs_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "purchase_needs_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_inventory_movement_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "purchase_needs_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "purchase_needs_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_needs_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["location_id"]
          },
          {
            foreignKeyName: "purchase_needs_policy_id_fkey"
            columns: ["policy_id"]
            isOneToOne: false
            referencedRelation: "stock_level_policies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_needs_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_needs_source_location_id_fkey"
            columns: ["source_location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_needs_source_location_id_fkey"
            columns: ["source_location_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["location_id"]
          },
        ]
      }
      purchase_notification_deliveries: {
        Row: {
          attempt_count: number
          channel: string
          created_at: string
          destination: string | null
          id: string
          last_attempt_at: string | null
          last_error: string | null
          provider_message_id: string | null
          purchase_order_id: string
          recipient_user_id: string
          sent_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempt_count?: number
          channel: string
          created_at?: string
          destination?: string | null
          id?: string
          last_attempt_at?: string | null
          last_error?: string | null
          provider_message_id?: string | null
          purchase_order_id: string
          recipient_user_id: string
          sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          attempt_count?: number
          channel?: string
          created_at?: string
          destination?: string | null
          id?: string
          last_attempt_at?: string | null
          last_error?: string | null
          provider_message_id?: string | null
          purchase_order_id?: string
          recipient_user_id?: string
          sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchase_notification_deliveries_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_notification_deliveries_recipient_user_id_fkey"
            columns: ["recipient_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_order_items: {
        Row: {
          created_at: string
          id: string
          item_id: string
          location_id: string | null
          purchase_need_id: string | null
          purchase_order_id: string
          quantity_accepted: number
          quantity_delivered: number
          quantity_ordered: number
          quantity_quoted: number | null
          quantity_received: number
          quantity_rejected: number
          unit_cost: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          item_id: string
          location_id?: string | null
          purchase_need_id?: string | null
          purchase_order_id: string
          quantity_accepted?: number
          quantity_delivered?: number
          quantity_ordered: number
          quantity_quoted?: number | null
          quantity_received?: number
          quantity_rejected?: number
          unit_cost?: number | null
        }
        Update: {
          created_at?: string
          id?: string
          item_id?: string
          location_id?: string | null
          purchase_need_id?: string | null
          purchase_order_id?: string
          quantity_accepted?: number
          quantity_delivered?: number
          quantity_ordered?: number
          quantity_quoted?: number | null
          quantity_received?: number
          quantity_rejected?: number
          unit_cost?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "purchase_order_items_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_order_items_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "purchase_order_items_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "purchase_order_items_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_inventory_movement_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "purchase_order_items_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "purchase_order_items_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_order_items_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["location_id"]
          },
          {
            foreignKeyName: "purchase_order_items_purchase_need_id_fkey"
            columns: ["purchase_need_id"]
            isOneToOne: false
            referencedRelation: "purchase_needs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_order_items_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_orders: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          cancellation_reason: string | null
          cancelled_at: string | null
          cancelled_by: string | null
          client_reference_id: string | null
          created_at: string
          created_by: string | null
          currency: string
          delivered_at: string | null
          expected_date: string | null
          id: string
          notes: string | null
          order_date: string
          payment_evidence_path: string | null
          payment_recorded_at: string | null
          payment_recorded_by: string | null
          payment_reference: string | null
          placed_at: string | null
          placement_late_entry_reason: string | null
          po_number: string
          quotation_evidence_path: string | null
          quotation_reference: string | null
          quote_late_entry_reason: string | null
          quoted_at: string | null
          quoted_total: number
          rejection_reason: string | null
          status: Database["public"]["Enums"]["purchase_order_status"]
          submitted_at: string | null
          submitted_by: string | null
          supplier_id: string | null
          updated_at: string
          workflow_status: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          cancellation_reason?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          client_reference_id?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          delivered_at?: string | null
          expected_date?: string | null
          id?: string
          notes?: string | null
          order_date?: string
          payment_evidence_path?: string | null
          payment_recorded_at?: string | null
          payment_recorded_by?: string | null
          payment_reference?: string | null
          placed_at?: string | null
          placement_late_entry_reason?: string | null
          po_number: string
          quotation_evidence_path?: string | null
          quotation_reference?: string | null
          quote_late_entry_reason?: string | null
          quoted_at?: string | null
          quoted_total?: number
          rejection_reason?: string | null
          status?: Database["public"]["Enums"]["purchase_order_status"]
          submitted_at?: string | null
          submitted_by?: string | null
          supplier_id?: string | null
          updated_at?: string
          workflow_status?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          cancellation_reason?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          client_reference_id?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          delivered_at?: string | null
          expected_date?: string | null
          id?: string
          notes?: string | null
          order_date?: string
          payment_evidence_path?: string | null
          payment_recorded_at?: string | null
          payment_recorded_by?: string | null
          payment_reference?: string | null
          placed_at?: string | null
          placement_late_entry_reason?: string | null
          po_number?: string
          quotation_evidence_path?: string | null
          quotation_reference?: string | null
          quote_late_entry_reason?: string | null
          quoted_at?: string | null
          quoted_total?: number
          rejection_reason?: string | null
          status?: Database["public"]["Enums"]["purchase_order_status"]
          submitted_at?: string | null
          submitted_by?: string | null
          supplier_id?: string | null
          updated_at?: string
          workflow_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchase_orders_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_orders_cancelled_by_fkey"
            columns: ["cancelled_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_orders_payment_recorded_by_fkey"
            columns: ["payment_recorded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_orders_submitted_by_fkey"
            columns: ["submitted_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_orders_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_receipt_lines: {
        Row: {
          id: string
          inventory_movement_id: string | null
          purchase_order_item_id: string
          purchase_receipt_id: string
          quality_notes: string | null
          quantity_accepted: number | null
          quantity_delivered: number
          quantity_rejected: number | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          inventory_movement_id?: string | null
          purchase_order_item_id: string
          purchase_receipt_id: string
          quality_notes?: string | null
          quantity_accepted?: number | null
          quantity_delivered: number
          quantity_rejected?: number | null
        }
        Update: {
          id?: string
          inventory_movement_id?: string | null
          purchase_order_item_id?: string
          purchase_receipt_id?: string
          quality_notes?: string | null
          quantity_accepted?: number | null
          quantity_delivered?: number
          quantity_rejected?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "purchase_receipt_lines_inventory_movement_id_fkey"
            columns: ["inventory_movement_id"]
            isOneToOne: false
            referencedRelation: "inventory_movements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_receipt_lines_inventory_movement_id_fkey"
            columns: ["inventory_movement_id"]
            isOneToOne: false
            referencedRelation: "v_inventory_movement_report"
            referencedColumns: ["movement_id"]
          },
          {
            foreignKeyName: "purchase_receipt_lines_purchase_order_item_id_fkey"
            columns: ["purchase_order_item_id"]
            isOneToOne: false
            referencedRelation: "purchase_order_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_receipt_lines_purchase_receipt_id_fkey"
            columns: ["purchase_receipt_id"]
            isOneToOne: false
            referencedRelation: "purchase_receipts"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_receipts: {
        Row: {
          arrival_late_entry_reason: string | null
          arrived_at: string | null
          client_reference_id: string
          delivery_evidence_path: string
          delivery_notes: string | null
          id: string
          inspected_at: string | null
          inspected_by: string | null
          inspected_effective_at: string | null
          inspection_late_entry_reason: string | null
          purchase_order_id: string
          quality_notes: string | null
          receipt_number: string
          recorded_at: string
          recorded_by: string
          status: string
        }
        ComputedFields: never
        Insert: {
          arrival_late_entry_reason?: string | null
          arrived_at?: string | null
          client_reference_id: string
          delivery_evidence_path: string
          delivery_notes?: string | null
          id?: string
          inspected_at?: string | null
          inspected_by?: string | null
          inspected_effective_at?: string | null
          inspection_late_entry_reason?: string | null
          purchase_order_id: string
          quality_notes?: string | null
          receipt_number: string
          recorded_at?: string
          recorded_by: string
          status?: string
        }
        Update: {
          arrival_late_entry_reason?: string | null
          arrived_at?: string | null
          client_reference_id?: string
          delivery_evidence_path?: string
          delivery_notes?: string | null
          id?: string
          inspected_at?: string | null
          inspected_by?: string | null
          inspected_effective_at?: string | null
          inspection_late_entry_reason?: string | null
          purchase_order_id?: string
          quality_notes?: string | null
          receipt_number?: string
          recorded_at?: string
          recorded_by?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchase_receipts_inspected_by_fkey"
            columns: ["inspected_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_receipts_purchase_order_id_fkey"
            columns: ["purchase_order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_receipts_recorded_by_fkey"
            columns: ["recorded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      purchasing_settings: {
        Row: {
          id: boolean
          routine_approval_threshold_naira: number | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          id?: boolean
          routine_approval_threshold_naira?: number | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          id?: boolean
          routine_approval_threshold_naira?: number | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "purchasing_settings_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      recipe_ingredients: {
        Row: {
          created_at: string
          id: string
          ingredient_item_id: string
          notes: string | null
          quantity: number | null
          recipe_id: string
          sort_order: number
          unit: string | null
          waste_pct: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          ingredient_item_id: string
          notes?: string | null
          quantity?: number | null
          recipe_id: string
          sort_order?: number
          unit?: string | null
          waste_pct?: number | null
        }
        Update: {
          created_at?: string
          id?: string
          ingredient_item_id?: string
          notes?: string | null
          quantity?: number | null
          recipe_id?: string
          sort_order?: number
          unit?: string | null
          waste_pct?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "recipe_ingredients_ingredient_item_id_fkey"
            columns: ["ingredient_item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recipe_ingredients_ingredient_item_id_fkey"
            columns: ["ingredient_item_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "recipe_ingredients_ingredient_item_id_fkey"
            columns: ["ingredient_item_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "recipe_ingredients_ingredient_item_id_fkey"
            columns: ["ingredient_item_id"]
            isOneToOne: false
            referencedRelation: "v_inventory_movement_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "recipe_ingredients_ingredient_item_id_fkey"
            columns: ["ingredient_item_id"]
            isOneToOne: false
            referencedRelation: "v_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "recipe_ingredients_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
        ]
      }
      recipes: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string
          created_by: string | null
          id: string
          notes: string | null
          product_item_id: string
          status: Database["public"]["Enums"]["recipe_status"]
          updated_at: string
          version: number
          waste_pct: number | null
          yield_quantity: number | null
          yield_unit: string | null
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          product_item_id: string
          status?: Database["public"]["Enums"]["recipe_status"]
          updated_at?: string
          version?: number
          waste_pct?: number | null
          yield_quantity?: number | null
          yield_unit?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          product_item_id?: string
          status?: Database["public"]["Enums"]["recipe_status"]
          updated_at?: string
          version?: number
          waste_pct?: number | null
          yield_quantity?: number | null
          yield_unit?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "recipes_product_item_id_fkey"
            columns: ["product_item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recipes_product_item_id_fkey"
            columns: ["product_item_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "recipes_product_item_id_fkey"
            columns: ["product_item_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "recipes_product_item_id_fkey"
            columns: ["product_item_id"]
            isOneToOne: false
            referencedRelation: "v_inventory_movement_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "recipes_product_item_id_fkey"
            columns: ["product_item_id"]
            isOneToOne: false
            referencedRelation: "v_item_stock"
            referencedColumns: ["item_id"]
          },
        ]
      }
      replenishment_discrepancies: {
        Row: {
          difference: number | null
          dispatch_id: string
          expected_quantity: number
          id: string
          item_id: string
          notes: string
          received_quantity: number
          reported_at: string
          reported_by: string | null
          request_id: string
          resolution_notes: string | null
          resolved_at: string | null
          resolved_by: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          difference?: never
          dispatch_id: string
          expected_quantity: number
          id?: string
          item_id: string
          notes: string
          received_quantity: number
          reported_at?: string
          reported_by?: string | null
          request_id: string
          resolution_notes?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
        }
        Update: {
          difference?: never
          dispatch_id?: string
          expected_quantity?: number
          id?: string
          item_id?: string
          notes?: string
          received_quantity?: number
          reported_at?: string
          reported_by?: string | null
          request_id?: string
          resolution_notes?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "replenishment_discrepancies_dispatch_id_fkey"
            columns: ["dispatch_id"]
            isOneToOne: false
            referencedRelation: "dispatches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "replenishment_discrepancies_dispatch_id_fkey"
            columns: ["dispatch_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["dispatch_id"]
          },
          {
            foreignKeyName: "replenishment_discrepancies_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "replenishment_discrepancies_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "replenishment_discrepancies_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "replenishment_discrepancies_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_inventory_movement_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "replenishment_discrepancies_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "replenishment_discrepancies_reported_by_fkey"
            columns: ["reported_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "replenishment_discrepancies_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "stock_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "replenishment_discrepancies_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_channels: {
        Row: {
          created_at: string
          default_charge_mode: string
          id: string
          is_active: boolean
          legacy_shop_id: string | null
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          default_charge_mode?: string
          id?: string
          is_active?: boolean
          legacy_shop_id?: string | null
          name: string
        }
        Update: {
          created_at?: string
          default_charge_mode?: string
          id?: string
          is_active?: boolean
          legacy_shop_id?: string | null
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "sales_channels_legacy_shop_id_fkey"
            columns: ["legacy_shop_id"]
            isOneToOne: true
            referencedRelation: "shops"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_order_items: {
        Row: {
          created_at: string
          id: string
          item_id: string
          quantity: number
          sales_order_id: string
          unit_price: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          item_id: string
          quantity: number
          sales_order_id: string
          unit_price?: number | null
        }
        Update: {
          created_at?: string
          id?: string
          item_id?: string
          quantity?: number
          sales_order_id?: string
          unit_price?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "sales_order_items_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_order_items_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "sales_order_items_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "sales_order_items_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_inventory_movement_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "sales_order_items_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "sales_order_items_sales_order_id_fkey"
            columns: ["sales_order_id"]
            isOneToOne: false
            referencedRelation: "sales_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_orders: {
        Row: {
          created_at: string
          created_by: string | null
          customer_id: string | null
          fulfilled_at: string | null
          fulfilled_by: string | null
          id: string
          notes: string | null
          order_date: string
          order_number: string
          status: Database["public"]["Enums"]["sales_order_status"]
          updated_at: string
          void_reason: string | null
          voided_at: string | null
          voided_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          fulfilled_at?: string | null
          fulfilled_by?: string | null
          id?: string
          notes?: string | null
          order_date?: string
          order_number: string
          status?: Database["public"]["Enums"]["sales_order_status"]
          updated_at?: string
          void_reason?: string | null
          voided_at?: string | null
          voided_by?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          fulfilled_at?: string | null
          fulfilled_by?: string | null
          id?: string
          notes?: string | null
          order_date?: string
          order_number?: string
          status?: Database["public"]["Enums"]["sales_order_status"]
          updated_at?: string
          void_reason?: string | null
          voided_at?: string | null
          voided_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sales_orders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      shop_assortments: {
        Row: {
          created_at: string
          id: string
          item_id: string
          shop_id: string
          target_level: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          item_id: string
          shop_id: string
          target_level?: number
        }
        Update: {
          created_at?: string
          id?: string
          item_id?: string
          shop_id?: string
          target_level?: number
        }
        Relationships: [
          {
            foreignKeyName: "shop_assortments_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shop_assortments_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "shop_assortments_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "shop_assortments_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_inventory_movement_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "shop_assortments_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "shop_assortments_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "shops"
            referencedColumns: ["id"]
          },
        ]
      }
      shop_stock_count_lines: {
        Row: {
          count_id: string
          created_at: string
          id: string
          item_id: string
          quantity_counted: number
        }
        ComputedFields: never
        Insert: {
          count_id: string
          created_at?: string
          id?: string
          item_id: string
          quantity_counted?: number
        }
        Update: {
          count_id?: string
          created_at?: string
          id?: string
          item_id?: string
          quantity_counted?: number
        }
        Relationships: [
          {
            foreignKeyName: "shop_stock_count_lines_count_id_fkey"
            columns: ["count_id"]
            isOneToOne: false
            referencedRelation: "shop_stock_counts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shop_stock_count_lines_count_id_fkey"
            columns: ["count_id"]
            isOneToOne: false
            referencedRelation: "v_shop_daily_balance"
            referencedColumns: ["closing_id"]
          },
          {
            foreignKeyName: "shop_stock_count_lines_count_id_fkey"
            columns: ["count_id"]
            isOneToOne: false
            referencedRelation: "v_shop_daily_balance"
            referencedColumns: ["opening_id"]
          },
          {
            foreignKeyName: "shop_stock_count_lines_count_id_fkey"
            columns: ["count_id"]
            isOneToOne: false
            referencedRelation: "v_shop_pending_closings"
            referencedColumns: ["closing_id"]
          },
          {
            foreignKeyName: "shop_stock_count_lines_count_id_fkey"
            columns: ["count_id"]
            isOneToOne: false
            referencedRelation: "v_shop_pending_closings"
            referencedColumns: ["opening_id"]
          },
          {
            foreignKeyName: "shop_stock_count_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shop_stock_count_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "shop_stock_count_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "shop_stock_count_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_inventory_movement_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "shop_stock_count_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_item_stock"
            referencedColumns: ["item_id"]
          },
        ]
      }
      shop_stock_counts: {
        Row: {
          count_date: string
          count_type: Database["public"]["Enums"]["stock_count_type"]
          created_at: string
          id: string
          notes: string | null
          shop_id: string
          status: Database["public"]["Enums"]["stock_count_status"]
          submitted_at: string | null
          submitted_by: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          count_date: string
          count_type: Database["public"]["Enums"]["stock_count_type"]
          created_at?: string
          id?: string
          notes?: string | null
          shop_id: string
          status?: Database["public"]["Enums"]["stock_count_status"]
          submitted_at?: string | null
          submitted_by?: string | null
          updated_at?: string
        }
        Update: {
          count_date?: string
          count_type?: Database["public"]["Enums"]["stock_count_type"]
          created_at?: string
          id?: string
          notes?: string | null
          shop_id?: string
          status?: Database["public"]["Enums"]["stock_count_status"]
          submitted_at?: string | null
          submitted_by?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "shop_stock_counts_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "shops"
            referencedColumns: ["id"]
          },
        ]
      }
      shops: {
        Row: {
          contact_email: string | null
          contact_phone: string | null
          created_at: string
          id: string
          is_active: boolean
          location: string | null
          manager_id: string | null
          name: string
          notes: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          location?: string | null
          manager_id?: string | null
          name: string
          notes?: string | null
          updated_at?: string
        }
        Update: {
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          location?: string | null
          manager_id?: string | null
          name?: string
          notes?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "shops_manager_id_fkey"
            columns: ["manager_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      stock_level_policies: {
        Row: {
          configured_at: string
          configured_by: string | null
          critical_level: number
          id: string
          is_active: boolean
          item_id: string
          location_id: string
          reorder_level: number
          source_location_id: string | null
          source_type: string
          target_level: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          configured_at?: string
          configured_by?: string | null
          critical_level: number
          id?: string
          is_active?: boolean
          item_id: string
          location_id: string
          reorder_level: number
          source_location_id?: string | null
          source_type: string
          target_level: number
          updated_at?: string
        }
        Update: {
          configured_at?: string
          configured_by?: string | null
          critical_level?: number
          id?: string
          is_active?: boolean
          item_id?: string
          location_id?: string
          reorder_level?: number
          source_location_id?: string | null
          source_type?: string
          target_level?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "stock_level_policies_configured_by_fkey"
            columns: ["configured_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_level_policies_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_level_policies_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "stock_level_policies_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "stock_level_policies_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_inventory_movement_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "stock_level_policies_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "stock_level_policies_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_level_policies_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["location_id"]
          },
          {
            foreignKeyName: "stock_level_policies_source_location_id_fkey"
            columns: ["source_location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_level_policies_source_location_id_fkey"
            columns: ["source_location_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["location_id"]
          },
        ]
      }
      stock_requests: {
        Row: {
          adjustment_reason: string | null
          approved_quantity: number | null
          archive_reason: string | null
          archived_at: string | null
          archived_by: string | null
          client_reference_id: string | null
          created_at: string
          destination_location_id: string | null
          destination_shop_id: string | null
          dispatch_id: string | null
          fulfilled_movement_id: string | null
          id: string
          item_id: string
          purpose: string
          quantity: number
          receipt_notes: string | null
          received_at: string | null
          received_quantity: number | null
          replenishment_status: string
          request_kind: string
          requested_by: string
          review_notes: string | null
          reviewed_at: string | null
          reviewer_id: string | null
          routed_need_id: string | null
          source_location_id: string | null
          status: Database["public"]["Enums"]["stock_request_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          adjustment_reason?: string | null
          approved_quantity?: number | null
          archive_reason?: string | null
          archived_at?: string | null
          archived_by?: string | null
          client_reference_id?: string | null
          created_at?: string
          destination_location_id?: string | null
          destination_shop_id?: string | null
          dispatch_id?: string | null
          fulfilled_movement_id?: string | null
          id?: string
          item_id: string
          purpose: string
          quantity: number
          receipt_notes?: string | null
          received_at?: string | null
          received_quantity?: number | null
          replenishment_status?: string
          request_kind?: string
          requested_by: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewer_id?: string | null
          routed_need_id?: string | null
          source_location_id?: string | null
          status?: Database["public"]["Enums"]["stock_request_status"]
          updated_at?: string
        }
        Update: {
          adjustment_reason?: string | null
          approved_quantity?: number | null
          archive_reason?: string | null
          archived_at?: string | null
          archived_by?: string | null
          client_reference_id?: string | null
          created_at?: string
          destination_location_id?: string | null
          destination_shop_id?: string | null
          dispatch_id?: string | null
          fulfilled_movement_id?: string | null
          id?: string
          item_id?: string
          purpose?: string
          quantity?: number
          receipt_notes?: string | null
          received_at?: string | null
          received_quantity?: number | null
          replenishment_status?: string
          request_kind?: string
          requested_by?: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewer_id?: string | null
          routed_need_id?: string | null
          source_location_id?: string | null
          status?: Database["public"]["Enums"]["stock_request_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "stock_requests_archived_by_fkey"
            columns: ["archived_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_requests_destination_location_id_fkey"
            columns: ["destination_location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_requests_destination_location_id_fkey"
            columns: ["destination_location_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["location_id"]
          },
          {
            foreignKeyName: "stock_requests_destination_shop_id_fkey"
            columns: ["destination_shop_id"]
            isOneToOne: false
            referencedRelation: "shops"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_requests_dispatch_id_fkey"
            columns: ["dispatch_id"]
            isOneToOne: false
            referencedRelation: "dispatches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_requests_dispatch_id_fkey"
            columns: ["dispatch_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["dispatch_id"]
          },
          {
            foreignKeyName: "stock_requests_fulfilled_movement_id_fkey"
            columns: ["fulfilled_movement_id"]
            isOneToOne: false
            referencedRelation: "inventory_movements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_requests_fulfilled_movement_id_fkey"
            columns: ["fulfilled_movement_id"]
            isOneToOne: false
            referencedRelation: "v_inventory_movement_report"
            referencedColumns: ["movement_id"]
          },
          {
            foreignKeyName: "stock_requests_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_requests_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "stock_requests_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "stock_requests_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_inventory_movement_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "stock_requests_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "stock_requests_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_requests_reviewer_id_fkey"
            columns: ["reviewer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_requests_routed_need_id_fkey"
            columns: ["routed_need_id"]
            isOneToOne: false
            referencedRelation: "purchase_needs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_requests_source_location_id_fkey"
            columns: ["source_location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_requests_source_location_id_fkey"
            columns: ["source_location_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["location_id"]
          },
        ]
      }
      suppliers: {
        Row: {
          contact_name: string | null
          created_at: string
          email: string | null
          id: string
          name: string
          notes: string | null
          phone: string | null
        }
        ComputedFields: never
        Insert: {
          contact_name?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name: string
          notes?: string | null
          phone?: string | null
        }
        Update: {
          contact_name?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          notes?: string | null
          phone?: string | null
        }
        Relationships: []
      }
      user_invites: {
        Row: {
          accepted_at: string | null
          cancel_reason: string | null
          cancelled_at: string | null
          cancelled_by: string | null
          created_at: string
          department: string | null
          email: string
          email_sent_at: string | null
          expires_at: string
          full_name: string | null
          id: string
          invited_by: string | null
          last_send_error: string | null
          role: Database["public"]["Enums"]["app_role"]
          send_count: number
          token: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          cancel_reason?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          created_at?: string
          department?: string | null
          email: string
          email_sent_at?: string | null
          expires_at?: string
          full_name?: string | null
          id?: string
          invited_by?: string | null
          last_send_error?: string | null
          role: Database["public"]["Enums"]["app_role"]
          send_count?: number
          token?: string
        }
        Update: {
          accepted_at?: string | null
          cancel_reason?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          created_at?: string
          department?: string | null
          email?: string
          email_sent_at?: string | null
          expires_at?: string
          full_name?: string | null
          id?: string
          invited_by?: string | null
          last_send_error?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          send_count?: number
          token?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      v_central_item_stock: {
        Row: {
          category: Database["public"]["Enums"]["inventory_category"] | null
          incoming_quantity: number | null
          item_code: string | null
          item_id: string | null
          location_id: string | null
          min_level: number | null
          name: string | null
          on_hand: number | null
          projected_quantity: number | null
          reorder_level: number | null
          sku: string | null
          status: string | null
          subcategory: string | null
          unit: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_daily_dispatch_report: {
        Row: {
          charge_mode: string | null
          client_id: string | null
          destination_location: string | null
          destination_location_id: string | null
          destination_name: string | null
          destination_type: string | null
          dispatch_id: string | null
          dispatch_line_id: string | null
          dispatched_at: string | null
          dispatched_by_name: string | null
          entered_late: boolean | null
          item_id: string | null
          item_name: string | null
          late_entry_reason: string | null
          linked_stocktake_number: string | null
          net_quantity: number | null
          quantity_dispatched: number | null
          quantity_returned: number | null
          received_at: string | null
          received_by_name: string | null
          recorded_at: string | null
          reference: string | null
          sales_channel_id: string | null
          shop_id: string | null
          sku: string | null
          source_location: string | null
          source_location_id: string | null
          status: Database["public"]["Enums"]["dispatch_status"] | null
          stock_effect: string | null
          unit: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "dispatches_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatches_destination_location_id_fkey"
            columns: ["destination_location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatches_destination_location_id_fkey"
            columns: ["destination_location_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["location_id"]
          },
          {
            foreignKeyName: "dispatches_sales_channel_id_fkey"
            columns: ["sales_channel_id"]
            isOneToOne: false
            referencedRelation: "sales_channels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatches_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "shops"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatches_source_location_id_fkey"
            columns: ["source_location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatches_source_location_id_fkey"
            columns: ["source_location_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["location_id"]
          },
        ]
      }
      v_dispatch_return_report: {
        Row: {
          condition_notes: string | null
          destination_name: string | null
          destination_type: string | null
          dispatch_id: string | null
          dispatch_reference: string | null
          dispatched_at: string | null
          item_id: string | null
          item_name: string | null
          late_entry_reason: string | null
          quantity_accepted: number | null
          quantity_rejected: number | null
          quantity_returned: number | null
          reason: string | null
          recorded_at: string | null
          recorded_by: string | null
          recorded_by_name: string | null
          return_id: string | null
          return_line_id: string | null
          return_number: string | null
          returned_at: string | null
          shop_id: string | null
          shop_name: string | null
          sku: string | null
          source_location: string | null
          source_location_id: string | null
          unit: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "dispatch_return_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatch_return_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "dispatch_return_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "dispatch_return_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_inventory_movement_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "dispatch_return_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "dispatch_returns_dispatch_id_fkey"
            columns: ["dispatch_id"]
            isOneToOne: false
            referencedRelation: "dispatches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatch_returns_dispatch_id_fkey"
            columns: ["dispatch_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["dispatch_id"]
          },
          {
            foreignKeyName: "dispatch_returns_recorded_by_fkey"
            columns: ["recorded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatches_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "shops"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatches_source_location_id_fkey"
            columns: ["source_location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatches_source_location_id_fkey"
            columns: ["source_location_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["location_id"]
          },
        ]
      }
      v_inventory_movement_report: {
        Row: {
          created_at: string | null
          direction: string | null
          dispatch_charge_mode: string | null
          dispatch_reference: string | null
          entered_late: boolean | null
          from_client_name: string | null
          from_shop_name: string | null
          item_id: string | null
          item_name: string | null
          location_id: string | null
          location_name: string | null
          movement_date: string | null
          movement_id: string | null
          occurred_at: string | null
          performed_by: string | null
          performed_by_name: string | null
          quantity: number | null
          reason: string | null
          sales_channel_name: string | null
          signed_quantity: number | null
          sku: string | null
          source: string | null
          to_client_name: string | null
          to_shop_name: string | null
          type: Database["public"]["Enums"]["movement_type"] | null
          unit: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "inventory_movements_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_movements_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["location_id"]
          },
        ]
      }
      v_item_location_stock: {
        Row: {
          item_id: string | null
          location_id: string | null
          on_hand: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "inventory_movements_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_movements_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "inventory_movements_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "inventory_movements_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_inventory_movement_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "inventory_movements_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "v_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "inventory_movements_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_movements_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["location_id"]
          },
        ]
      }
      v_item_stock: {
        Row: {
          category: Database["public"]["Enums"]["inventory_category"] | null
          item_code: string | null
          item_id: string | null
          min_level: number | null
          name: string | null
          on_hand: number | null
          reorder_level: number | null
          sku: string | null
          status: string | null
          subcategory: string | null
          unit: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_production_report: {
        Row: {
          batch_id: string | null
          batch_number: string | null
          consumption_id: string | null
          entered_late: boolean | null
          expected_quantity: number | null
          late_entry_reason: string | null
          location_id: string | null
          location_name: string | null
          material_category:
            | Database["public"]["Enums"]["inventory_category"]
            | null
          material_item_id: string | null
          material_name: string | null
          material_sku: string | null
          material_unit: string | null
          output_linked_stocktake_number: string | null
          output_stock_effect: string | null
          packaging_exception_reason: string | null
          packaging_linked_stocktake_number: string | null
          packaging_setup_id: string | null
          packaging_setup_missing: boolean | null
          packaging_stock_effect: string | null
          packaging_variance: number | null
          produced_at: string | null
          product_item_id: string | null
          product_name: string | null
          product_sku: string | null
          product_unit: string | null
          qc_notes: string | null
          quantity_produced: number | null
          quantity_used: number | null
          recorded_at: string | null
          staff_id: string | null
          staff_name: string | null
          status: Database["public"]["Enums"]["batch_status"] | null
          stocktake_treatment: string | null
          variance_reason: string | null
          waste_quantity: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "production_batches_packaging_setup_id_fkey"
            columns: ["packaging_setup_id"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_batches_product_item_id_fkey"
            columns: ["product_item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_batches_product_item_id_fkey"
            columns: ["product_item_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "production_batches_product_item_id_fkey"
            columns: ["product_item_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "production_batches_product_item_id_fkey"
            columns: ["product_item_id"]
            isOneToOne: false
            referencedRelation: "v_inventory_movement_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "production_batches_product_item_id_fkey"
            columns: ["product_item_id"]
            isOneToOne: false
            referencedRelation: "v_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "production_consumption_item_id_fkey"
            columns: ["material_item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_consumption_item_id_fkey"
            columns: ["material_item_id"]
            isOneToOne: false
            referencedRelation: "v_central_item_stock"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "production_consumption_item_id_fkey"
            columns: ["material_item_id"]
            isOneToOne: false
            referencedRelation: "v_daily_dispatch_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "production_consumption_item_id_fkey"
            columns: ["material_item_id"]
            isOneToOne: false
            referencedRelation: "v_inventory_movement_report"
            referencedColumns: ["item_id"]
          },
          {
            foreignKeyName: "production_consumption_item_id_fkey"
            columns: ["material_item_id"]
            isOneToOne: false
            referencedRelation: "v_item_stock"
            referencedColumns: ["item_id"]
          },
        ]
      }
      v_shop_daily_balance: {
        Row: {
          actual_closing: number | null
          closing_id: string | null
          closing_status:
            | Database["public"]["Enums"]["stock_count_status"]
            | null
          count_date: string | null
          expected_closing: number | null
          item_id: string | null
          opening_id: string | null
          opening_qty: number | null
          opening_status:
            | Database["public"]["Enums"]["stock_count_status"]
            | null
          received: number | null
          restock_recommendation: number | null
          returned: number | null
          shop_id: string | null
          sold: number | null
          target_level: number | null
          variance: number | null
          wasted: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_shop_pending_closings: {
        Row: {
          closing_id: string | null
          closing_status:
            | Database["public"]["Enums"]["stock_count_status"]
            | null
          count_date: string | null
          opening_id: string | null
          shop_id: string | null
          shop_name: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "shop_stock_counts_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "shops"
            referencedColumns: ["id"]
          },
        ]
      }
      v_shop_top_restock: {
        Row: {
          actual_closing: number | null
          count_date: string | null
          item_id: string | null
          item_name: string | null
          restock_recommendation: number | null
          shop_id: string | null
          shop_name: string | null
          sku: string | null
          target_level: number | null
          unit: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      approve_central_stocktake: {
        Args: { _stocktake_id: string }
        Returns: undefined
      }
      approve_recipe: { Args: { _recipe_id: string }; Returns: undefined }
      approve_replenishment_request: {
        Args: {
          _approved_quantity: number
          _notes?: string
          _request_id: string
        }
        Returns: string
      }
      approve_stock_request: {
        Args: { _notes?: string; _request_id: string }
        Returns: string
      }
      assert_no_later_central_count: {
        Args: {
          _item_id: string
          _location_id: string
          _manager_override?: boolean
          _occurred_at: string
          _override_reason?: string
        }
        Returns: string
      }
      bootstrap_allowed: { Args: Record<PropertyKey, never>; Returns: boolean }
      cancel_purchase_order: {
        Args: { _purchase_order_id: string; _reason: string }
        Returns: string
      }
      cancel_replenishment_request: {
        Args: { _reason: string; _request_id: string }
        Returns: undefined
      }
      cancel_user_invite: {
        Args: { _invite_id: string; _reason: string }
        Returns: undefined
      }
      confirm_dispatch_receipt: {
        Args: { _client_reference_id: string; _dispatch_id: string }
        Returns: string
      }
      confirm_replenishment_receipt: {
        Args: {
          _client_reference_id: string
          _notes?: string
          _received_quantity: number
          _request_id: string
        }
        Returns: string
      }
      create_central_stocktake: {
        Args: { _client_reference_id: string; _notes: string; _scope: string }
        Returns: string
      }
      create_central_stocktake_with_date: {
        Args: {
          _client_reference_id: string
          _counted_at: string
          _late_entry_reason: string
          _notes: string
          _override_later_count?: boolean
          _scope: string
        }
        Returns: string
      }
      create_dispatch: {
        Args: {
          _client_id: string
          _invoice_number: string
          _invoice_url: string
          _lines: Json
          _notes: string
          _reference: string
          _shop_id: string
          _vehicle: string
        }
        Returns: string
      }
      create_dispatch_with_date: {
        Args: {
          _client_id: string
          _dispatched_at: string
          _invoice_number: string
          _invoice_url: string
          _late_entry_reason: string
          _lines: Json
          _notes: string
          _reference: string
          _shop_id: string
          _stocktake_treatment: string
          _vehicle: string
        }
        Returns: string
      }
      create_manual_purchase_need: {
        Args: {
          _client_reference_id: string
          _item_id: string
          _location_id: string
          _priority: string
          _quantity: number
          _reason: string
          _required_date: string
        }
        Returns: string
      }
      create_manual_purchase_need_with_date: {
        Args: {
          _client_reference_id: string
          _item_id: string
          _late_entry_reason: string
          _location_id: string
          _observed_at: string
          _priority: string
          _quantity: number
          _reason: string
          _required_date: string
        }
        Returns: string
      }
      create_quoted_purchase_order: {
        Args: {
          _client_reference_id: string
          _expected_date: string
          _lines: Json
          _notes: string
          _quotation_evidence_path: string
          _quotation_reference: string
          _supplier_id: string
        }
        Returns: string
      }
      create_quoted_purchase_order_with_date: {
        Args: {
          _client_reference_id: string
          _expected_date: string
          _late_entry_reason: string
          _lines: Json
          _notes: string
          _quotation_evidence_path: string
          _quotation_reference: string
          _quoted_at: string
          _supplier_id: string
        }
        Returns: string
      }
      create_sales_channel_dispatch_with_date: {
        Args: {
          _charge_mode: string
          _dispatched_at: string
          _invoice_number: string
          _invoice_url: string
          _late_entry_reason: string
          _lines: Json
          _notes: string
          _reference: string
          _sales_channel_id: string
          _stocktake_treatment: string
          _vehicle: string
        }
        Returns: string
      }
      decide_purchase_order: {
        Args: {
          _approve: boolean
          _purchase_order_id: string
          _reason?: string
        }
        Returns: string
      }
      delete_inventory_item: {
        Args: { _item_id: string; _reason: string }
        Returns: undefined
      }
      delete_shop_stock_count: {
        Args: { _count_id: string }
        Returns: undefined
      }
      evaluate_stock_policy: { Args: { _policy_id: string }; Returns: string }
      fulfill_sales_order: { Args: { _order_id: string }; Returns: undefined }
      has_any_role: {
        Args: {
          _roles: Database["public"]["Enums"]["app_role"][]
          _user_id: string
        }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      inspect_purchase_receipt: {
        Args: {
          _client_reference_id: string
          _lines: Json
          _purchase_receipt_id: string
          _quality_notes: string
        }
        Returns: string
      }
      inspect_purchase_receipt_with_date: {
        Args: {
          _client_reference_id: string
          _inspected_at: string
          _late_entry_reason: string
          _lines: Json
          _override_later_count?: boolean
          _purchase_receipt_id: string
          _quality_notes: string
        }
        Returns: string
      }
      is_active_staff: { Args: { _user_id: string }; Returns: boolean }
      issue_replenishment_request: {
        Args: {
          _client_reference_id: string
          _notes?: string
          _request_id: string
          _vehicle?: string
        }
        Returns: string
      }
      mark_purchase_need_ready: {
        Args: {
          _need_id: string
          _priority: string
          _quantity: number
          _reason: string
          _required_date: string
        }
        Returns: string
      }
      operational_feature_enabled: {
        Args: { _feature_key: string }
        Returns: boolean
      }
      perform_go_live_reset: { Args: { _confirmation: string }; Returns: Json }
      prepare_morning_replenishment: {
        Args: { _client_reference_id: string; _need_id: string }
        Returns: string
      }
      preview_backdated_dispatch_stocktakes: {
        Args: { _dispatched_at: string; _item_ids: string[] }
        Returns: {
          count_number: string
          item_id: string
          stocktake_id: string
          submitted_at: string
        }[]
      }
      preview_backdated_production_stocktakes: {
        Args: { _item_ids: string[]; _produced_at: string }
        Returns: {
          count_number: string
          item_id: string
          stocktake_id: string
          submitted_at: string
        }[]
      }
      preview_stock_on_hand_at: {
        Args: {
          _item_id: string
          _late_entry_reason?: string
          _location_id: string
          _occurred_at: string
          _override_later_count?: boolean
        }
        Returns: number
      }
      record_factory_return: {
        Args: {
          _client_reference_id: string
          _condition_notes?: string
          _dispatch_id: string
          _lines: Json
          _reason: string
        }
        Returns: string
      }
      record_factory_return_with_date: {
        Args: {
          _client_reference_id: string
          _condition_notes: string
          _dispatch_id: string
          _late_entry_reason: string
          _lines: Json
          _override_later_count?: boolean
          _reason: string
          _returned_at: string
        }
        Returns: string
      }
      record_later_count_reconciliation: {
        Args: {
          _count_number: string
          _delta: number
          _item_id: string
          _location_id: string
          _movement_id: string
          _override_reason: string
        }
        Returns: undefined
      }
      record_location_stock_count: {
        Args: {
          _item_id: string
          _location_id: string
          _physical_qty: number
          _reason: string
        }
        Returns: string
      }
      record_location_stock_count_with_date: {
        Args: {
          _client_reference_id: string
          _item_id: string
          _late_entry_reason: string
          _location_id: string
          _occurred_at: string
          _override_later_count?: boolean
          _physical_qty: number
          _reason: string
        }
        Returns: string
      }
      record_manual_movement: {
        Args: {
          _item_id: string
          _location_id: string
          _quantity: number
          _reason: string
          _type: Database["public"]["Enums"]["movement_type"]
        }
        Returns: string
      }
      record_manual_movement_with_date: {
        Args: {
          _client_reference_id: string
          _item_id: string
          _late_entry_reason: string
          _location_id: string
          _occurred_at: string
          _override_later_count?: boolean
          _quantity: number
          _reason: string
          _type: Database["public"]["Enums"]["movement_type"]
        }
        Returns: string
      }
      record_packaged_production: {
        Args: {
          _batch_number: string
          _consumption: Json
          _packaging_exception_reason?: string
          _product_item_id: string
          _qc_notes?: string
          _quantity: number
        }
        Returns: string
      }
      record_packaged_production_with_date: {
        Args: {
          _batch_number: string
          _consumption: Json
          _late_entry_reason: string
          _packaging_exception_reason: string
          _produced_at: string
          _product_item_id: string
          _qc_notes: string
          _quantity: number
          _stocktake_treatment: string
        }
        Returns: string
      }
      record_production: {
        Args: {
          _batch_number: string
          _consumption: Json
          _product_item_id: string
          _qc_notes?: string
          _quantity: number
        }
        Returns: string
      }
      record_purchase_delivery: {
        Args: {
          _client_reference_id: string
          _delivery_evidence_path: string
          _lines: Json
          _notes: string
          _purchase_order_id: string
        }
        Returns: string
      }
      record_purchase_delivery_with_date: {
        Args: {
          _arrived_at: string
          _client_reference_id: string
          _delivery_evidence_path: string
          _late_entry_reason: string
          _lines: Json
          _notes: string
          _purchase_order_id: string
        }
        Returns: string
      }
      record_purchase_payment: {
        Args: {
          _payment_evidence_path: string
          _payment_reference: string
          _purchase_order_id: string
        }
        Returns: string
      }
      record_purchase_payment_with_date: {
        Args: {
          _late_entry_reason: string
          _payment_evidence_path: string
          _payment_reference: string
          _placed_at: string
          _purchase_order_id: string
        }
        Returns: string
      }
      record_shop_return: {
        Args: { _dispatch_id: string; _lines: Json; _reason: string }
        Returns: undefined
      }
      record_stock_adjustment: {
        Args: {
          _direction: string
          _item_id: string
          _quantity: number
          _reason: string
        }
        Returns: string
      }
      refresh_central_stocktake_expected: {
        Args: { _stocktake_id: string }
        Returns: undefined
      }
      reject_central_stocktake: {
        Args: { _reason: string; _stocktake_id: string }
        Returns: undefined
      }
      reject_stock_request: {
        Args: { _notes: string; _request_id: string }
        Returns: undefined
      }
      revise_approved_packaging_setup: {
        Args: {
          _change_reason: string
          _lines: Json
          _notes: string
          _recipe_id: string
        }
        Returns: string
      }
      save_central_stocktake_lines: {
        Args: { _lines: Json; _stocktake_id: string }
        Returns: undefined
      }
      set_user_active_status: {
        Args: { _is_active: boolean; _reason: string; _target_user_id: string }
        Returns: undefined
      }
      stock_on_hand_at: {
        Args: { _item_id: string; _location_id: string; _occurred_at: string }
        Returns: number
      }
      submit_central_stocktake: {
        Args: { _stocktake_id: string }
        Returns: undefined
      }
      submit_central_stocktake_with_date: {
        Args: { _stocktake_id: string }
        Returns: undefined
      }
      submit_quoted_purchase_order: {
        Args: { _purchase_order_id: string }
        Returns: string
      }
      submit_shop_stock_count: {
        Args: { _count_id: string }
        Returns: undefined
      }
      upsert_stock_level_policy: {
        Args: {
          _critical_level: number
          _item_id: string
          _location_id: string
          _reorder_level: number
          _source_location_id?: string
          _source_type: string
          _target_level: number
        }
        Returns: string
      }
      validate_operational_event_time: {
        Args: { _late_entry_reason: string; _occurred_at: string }
        Returns: boolean
      }
      validate_user_invite: {
        Args: { _token: string }
        Returns: {
          email: string
          expires_at: string
          full_name: string
        }[]
      }
      void_sales_order: {
        Args: { _order_id: string; _reason: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role:
        | "super_admin"
        | "management"
        | "operations_manager"
        | "production"
        | "inventory_officer"
        | "procurement"
        | "admin"
        | "event_team"
        | "sales"
        | "readonly"
        | "shop_supervisor"
      batch_status:
        | "planned"
        | "in_progress"
        | "completed"
        | "qc_passed"
        | "qc_failed"
      customer_type: "retail" | "wholesale" | "outlet" | "online"
      dispatch_status:
        | "draft"
        | "dispatched"
        | "received"
        | "reconciled"
        | "cancelled"
      inventory_category:
        | "packaging"
        | "raw_material"
        | "consumable"
        | "finished_good"
        | "semi_finished"
      movement_type:
        | "stock_in"
        | "stock_out"
        | "transfer"
        | "adjustment"
        | "damaged"
        | "expired"
        | "wastage"
        | "production_consume"
        | "production_output"
        | "opening_balance"
        | "receipt"
        | "sale"
        | "adjustment_in"
        | "adjustment_out"
      notification_level: "info" | "warn" | "critical"
      purchase_order_status:
        | "draft"
        | "ordered"
        | "partial"
        | "received"
        | "cancelled"
      recipe_status: "draft" | "pending_approval" | "approved" | "retired"
      sales_order_status: "draft" | "confirmed" | "fulfilled" | "void"
      stock_count_status: "draft" | "submitted"
      stock_count_type: "opening" | "closing"
      stock_request_status:
        | "pending"
        | "approved"
        | "rejected"
        | "fulfilled"
        | "cancelled"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "super_admin",
        "management",
        "operations_manager",
        "production",
        "inventory_officer",
        "procurement",
        "admin",
        "event_team",
        "sales",
        "readonly",
        "shop_supervisor",
      ],
      batch_status: [
        "planned",
        "in_progress",
        "completed",
        "qc_passed",
        "qc_failed",
      ],
      customer_type: ["retail", "wholesale", "outlet", "online"],
      dispatch_status: [
        "draft",
        "dispatched",
        "received",
        "reconciled",
        "cancelled",
      ],
      inventory_category: [
        "packaging",
        "raw_material",
        "consumable",
        "finished_good",
        "semi_finished",
      ],
      movement_type: [
        "stock_in",
        "stock_out",
        "transfer",
        "adjustment",
        "damaged",
        "expired",
        "wastage",
        "production_consume",
        "production_output",
        "opening_balance",
        "receipt",
        "sale",
        "adjustment_in",
        "adjustment_out",
      ],
      notification_level: ["info", "warn", "critical"],
      purchase_order_status: [
        "draft",
        "ordered",
        "partial",
        "received",
        "cancelled",
      ],
      recipe_status: ["draft", "pending_approval", "approved", "retired"],
      sales_order_status: ["draft", "confirmed", "fulfilled", "void"],
      stock_count_status: ["draft", "submitted"],
      stock_count_type: ["opening", "closing"],
      stock_request_status: [
        "pending",
        "approved",
        "rejected",
        "fulfilled",
        "cancelled",
      ],
    },
  },
} as const
