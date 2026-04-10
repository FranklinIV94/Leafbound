extends Node

signal dialog_requested(speaker_id)
signal combat_initiated(trainer_id)

func emit_dialog(speaker_id: String) -> void:
    emit_signal("dialog_requested", speaker_id)

func emit_combat(trainer_id: String) -> void:
    emit_signal("combat_initiated", trainer_id)
