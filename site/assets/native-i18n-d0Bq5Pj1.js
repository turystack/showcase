const m=`{
  "disabledReason": {
    "unavailable": "Unavailable"
  },
  "common": {
    "back": "Back",
    "ok": "OK",
    "done": "Done"
  },
  "indicator": {
    "count": "{count} new",
    "overflow": "{max}+",
    "dot": "New"
  },
  "notifications": {
    "markRead": "Mark as read",
    "markUnread": "Mark as unread"
  },
  "passwordInput": {
    "rules": {
      "minLength": "At least {count} characters",
      "uppercase": "An uppercase letter",
      "lowercase": "A lowercase letter",
      "digit": "A number",
      "special": "A special character"
    }
  },
  "otpInput": {
    "label": "One-time code",
    "resend": "Resend code",
    "resendIn": "Resend in {time}"
  },
  "input": {
    "counter": "{count} of {max} characters"
  },
  "select": {
    "clear": "Clear selection",
    "more": "+{count}",
    "emptyDescription": "Try another search, or come back later.",
    "errorDescription": "Check your connection and try again.",
    "denied": "No access to these options",
    "deniedDescription": "Ask whoever manages your account for access."
  },
  "colorPicker": {
    "custom": "Custom colour",
    "hue": "Hue",
    "saturation": "Saturation",
    "brightness": "Brightness"
  },
  "collapsible": {
    "expanded": "Expanded",
    "collapsed": "Collapsed"
  },
  "phoneInput": {
    "selectedCountry": "Country: {country}",
    "choose": "Choose a country"
  },
  "switch": {
    "on": "On",
    "off": "Off"
  },
  "checkbox": {
    "checked": "Checked",
    "unchecked": "Not checked",
    "mixed": "Mixed"
  },
  "rating": {
    "value": "{value} of {max} stars"
  },
  "slider": {
    "rangeStart": "Minimum",
    "rangeEnd": "Maximum"
  },
  "calendar": {
    "marked": "Marked",
    "previousMonth": "Previous month",
    "nextMonth": "Next month"
  },
  "dateRangeInput": {
    "range": "{from} to {to}"
  },
  "video": {
    "play": "Play",
    "pause": "Pause",
    "soundOn": "Sound on",
    "soundOff": "Sound off"
  },
  "timeline": {
    "done": "Done",
    "current": "In progress",
    "pending": "Pending",
    "error": "Failed"
  },
  "filePicker": {
    "library": "Choose from library",
    "takePhoto": "Take photo",
    "recordVideo": "Record video",
    "files": "Choose file"
  },
  "uploader": {
    "add": "Add files",
    "uploaded": "Uploaded"
  },
  "errorText": {
    "unexpected": "Something went wrong. Try again.",
    "unprocessableEntity": "This cannot be done right now."
  },
  "wizard": {
    "step": "Step {index} of {total}",
    "counter": "{index}/{total}"
  },
  "bulkActions": {
    "deselectAll": "Deselect all",
    "selectAll": "Select all"
  },
  "carousel": {
    "pause": "Pause slideshow",
    "play": "Play slideshow"
  },
  "field": {
    "required": "required"
  },
  "numberInput": {
    "decrease": "Decrease",
    "increase": "Increase"
  },
  "timeInput": {
    "range": "Between {from} and {to}",
    "keyboard": "Type the time",
    "dial": "Pick on the clock"
  },
  "camera": {
    "denied": "Camera access is off. Allow it in the device settings to continue.",
    "openSettings": "Open settings",
    "unavailable": "This device has no camera.",
    "failed": "The camera could not be started. It may be in use by another app."
  },
  "deviceAccess": {
    "allow": "Allow",
    "notNow": "Not now",
    "openSettings": "Open settings",
    "unavailable": "This device does not have this feature.",
    "granted": "Access allowed",
    "camera": {
      "title": "Allow camera access",
      "description": "Use the camera to photograph documents and scan codes without leaving the app.",
      "blocked": "Camera access is off. Turn it on in the device settings."
    },
    "location": {
      "title": "Allow location access",
      "description": "We show what is near you on the map while you use the app.",
      "blocked": "Location access is off. Turn it on in the device settings."
    },
    "notifications": {
      "title": "Turn on notifications",
      "description": "Get updates on orders, messages and reminders as they happen.",
      "blocked": "Notifications are off. Turn them on in the device settings."
    }
  },
  "notificationSettings": {
    "permission": "Permission",
    "on": "On",
    "off": "Off",
    "quiet": "Delivered quietly",
    "notAsked": "Not turned on",
    "enable": "Turn on notifications",
    "manage": "Manage in settings",
    "channels": "Notification types",
    "channelOn": "On",
    "channelOff": "Off"
  },
  "barcodeScanner": {
    "read": "Code read: {value}"
  },
  "cameraCapture": {
    "shutter": "Take photo",
    "retake": "Retake",
    "use": "Use photo",
    "flip": "Switch camera",
    "flash": "Flash",
    "flashAuto": "Automatic",
    "flashOn": "On",
    "flashOff": "Off",
    "guideDocument": "Fit the document inside the frame",
    "guideFace": "Fit your face inside the oval",
    "captured": "Photo taken",
    "count": "{count} of {max} photos",
    "removePhoto": "Remove photo {index}"
  },
  "mapView": {
    "myLocation": "Show my location"
  },
  "chip": {
    "valueFormat": "{label}: {value}"
  },
  "currencyInput": {
    "toggleSign": "Change sign"
  },
  "molda": {
    "enums": {
      "unknown": "Other"
    }
  },
  "offline": {
    "title": "No connection",
    "description": "You are offline. What you see may be out of date.",
    "updatedAt": "Updated at {time}"
  },
  "chat": {
    "newMessages": "New messages",
    "placeholder": "Message",
    "send": "Send",
    "sending": "Sending",
    "sent": "Sent",
    "failed": "Not sent",
    "read": "Read",
    "you": "You",
    "typingOne": "{name} is typing…",
    "typingTwo": "{first} and {second} are typing…",
    "typingSeveral": "{name} and {others} others are typing…"
  },
  "connection": {
    "reconnecting": "Reconnecting…",
    "queued": "What you send goes out when you are back online."
  }
}
`,f=`{
  "sourceLanguage": "en",
  "strings": {
    "access.errors.forbidden": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Sie haben keine Berechtigung dafür."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "You do not have permission to do this."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No tienes permiso para hacer esto."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Vous n’avez pas l’autorisation de faire cela."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Você não tem permissão para fazer isto."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Você não tem permissão para fazer isto."
          }
        }
      }
    },
    "access.errors.required_action": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Schließen Sie zuerst den ausstehenden Schritt ab, um fortzufahren."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Finish the pending step before going on."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Completa el paso pendiente para continuar."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Terminez l’étape en attente pour continuer."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Conclua a etapa pendente para continuar."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Conclua a etapa pendente para continuar."
          }
        }
      }
    },
    "access.errors.unauthorized": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Ihre Sitzung ist abgelaufen. Melden Sie sich erneut an."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Your session has ended. Sign in again."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Tu sesión terminó. Vuelve a iniciar sesión."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Votre session a expiré. Reconnectez-vous."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Sua sessão terminou. Entre novamente."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Sua sessão terminou. Entre novamente."
          }
        }
      }
    },
    "actionImpact.blockedTitle": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Das ist noch nicht möglich"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "This cannot go ahead yet"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Esto todavía no puede seguir"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Cette action ne peut pas encore aboutir"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Isto ainda não pode seguir"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Isto ainda não pode seguir"
          }
        }
      }
    },
    "actionImpact.blockerFallback": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Etwas verhindert diese Aktion"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Something prevents this action"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Algo impide esta acción"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Un élément empêche cette action"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Algo impede esta ação"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Algo impede esta ação"
          }
        }
      }
    },
    "actionImpact.errorBlocked": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Die Auswirkungen konnten nicht ermittelt werden, daher kann nicht bestätigt werden."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "The impact could not be read, so this cannot be confirmed."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No se pudo leer el impacto, así que no se puede confirmar."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Impossible de lire l’impact, cette action ne peut donc pas être confirmée."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Não foi possível ler o impacto, então não dá para confirmar."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Não foi possível ler o impacto, então não dá para confirmar."
          }
        }
      }
    },
    "actionImpact.errorTitle": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Die Auswirkungen dieser Aktion konnten nicht ermittelt werden"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Could not read what this action reaches"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No se pudo leer lo que alcanza esta acción"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Impossible de lire ce que cette action concerne"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Não foi possível ler o que esta ação atinge"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Não foi possível ler o que esta ação atinge"
          }
        }
      }
    },
    "actionImpact.impactedTitle": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Das betrifft außerdem"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "This also reaches"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Esto también alcanza"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Cette action concerne aussi"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Isto também atinge"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Isto também atinge"
          }
        }
      }
    },
    "actionImpact.irreversible": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Ich verstehe, dass diese Aktion nicht rückgängig gemacht werden kann."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "I understand this action cannot be undone."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Entiendo que esta acción no se puede deshacer."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Je comprends que cette action est irréversible."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Entendo que esta ação não pode ser desfeita."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Entendo que esta ação não pode ser desfeita."
          }
        }
      }
    },
    "actionImpact.kindCount": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld %2$@"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld %2$@"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld %2$@"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld %2$@"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld %2$@"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld %2$@"
          }
        }
      }
    },
    "actionImpact.pending": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Auswirkungen werden ermittelt…"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Reading the impact…"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Leyendo el impacto…"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Lecture de l’impact…"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Lendo o impacto…"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Lendo o impacto…"
          }
        }
      }
    },
    "actionImpact.remainder": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "+%1$lld weitere"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "+%1$lld more"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "+%1$lld más"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "+%1$lld de plus"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "+%1$lld a mais"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "+%1$lld a mais"
          }
        }
      }
    },
    "barcodeScanner.read": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Code gelesen: %1$@"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Code read: %1$@"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Código leído: %1$@"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Code lu : %1$@"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Código lido: %1$@"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Código lido: %1$@"
          }
        }
      }
    },
    "bulkActions.clear": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Auswahl aufheben"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Clear selection"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Quitar selección"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Effacer la sélection"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Limpar seleção"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Limpar seleção"
          }
        }
      }
    },
    "bulkActions.deselectAll": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Alle abwählen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Deselect all"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Deseleccionar todo"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Tout désélectionner"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Desmarcar tudo"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Desmarcar tudo"
          }
        }
      }
    },
    "bulkActions.more": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Weitere Aktionen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "More actions"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Más acciones"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Plus d’actions"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Mais ações"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Mais ações"
          }
        }
      }
    },
    "bulkActions.selectAll": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Alle auswählen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Select all"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Seleccionar todo"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Tout sélectionner"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Selecionar tudo"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Selecionar tudo"
          }
        }
      }
    },
    "bulkActions.selected": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "variations": {
            "plural": {
              "one": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld ausgewählt"
                }
              },
              "other": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld ausgewählt"
                }
              }
            }
          }
        },
        "en": {
          "variations": {
            "plural": {
              "one": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld selected"
                }
              },
              "other": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld selected"
                }
              }
            }
          }
        },
        "es": {
          "variations": {
            "plural": {
              "many": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld seleccionados"
                }
              },
              "one": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld seleccionado"
                }
              },
              "other": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld seleccionados"
                }
              }
            }
          }
        },
        "fr": {
          "variations": {
            "plural": {
              "many": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld sélectionnés"
                }
              },
              "one": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld sélectionné"
                }
              },
              "other": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld sélectionnés"
                }
              }
            }
          }
        },
        "pt": {
          "variations": {
            "plural": {
              "many": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld selecionados"
                }
              },
              "one": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld selecionado"
                }
              },
              "other": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld selecionados"
                }
              }
            }
          }
        },
        "pt-BR": {
          "variations": {
            "plural": {
              "many": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld selecionados"
                }
              },
              "one": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld selecionado"
                }
              },
              "other": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld selecionados"
                }
              }
            }
          }
        }
      }
    },
    "calendar.marked": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Markiert"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Marked"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Marcado"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Marqué"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Marcado"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Marcado"
          }
        }
      }
    },
    "calendar.nextMonth": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Nächster Monat"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Next month"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Mes siguiente"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Mois suivant"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Próximo mês"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Próximo mês"
          }
        }
      }
    },
    "calendar.previousMonth": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Voriger Monat"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Previous month"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Mes anterior"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Mois précédent"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Mês anterior"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Mês anterior"
          }
        }
      }
    },
    "camera.denied": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Der Kamerazugriff ist aus. Erlauben Sie ihn in den Geräteeinstellungen, um fortzufahren."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Camera access is off. Allow it in the device settings to continue."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "El acceso a la cámara está desactivado. Permítelo en los ajustes del dispositivo para continuar."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "L’accès à l’appareil photo est désactivé. Autorisez-le dans les réglages de l’appareil pour continuer."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "O acesso à câmera está desligado. Permita nos ajustes do aparelho para continuar."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "O acesso à câmera está desligado. Permita nos ajustes do aparelho para continuar."
          }
        }
      }
    },
    "camera.failed": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Die Kamera konnte nicht gestartet werden. Vielleicht nutzt sie gerade eine andere App."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "The camera could not be started. It may be in use by another app."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No se pudo iniciar la cámara. Puede estar en uso por otra app."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Impossible de démarrer l’appareil photo. Il est peut-être utilisé par une autre app."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Não foi possível iniciar a câmera. Ela pode estar em uso por outro app."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Não foi possível iniciar a câmera. Ela pode estar em uso por outro app."
          }
        }
      }
    },
    "camera.openSettings": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Einstellungen öffnen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Open settings"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Abrir configuración"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Ouvrir les réglages"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Abrir configurações"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Abrir configurações"
          }
        }
      }
    },
    "camera.unavailable": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Dieses Gerät hat keine Kamera."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "This device has no camera."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Este dispositivo no tiene cámara."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Cet appareil n’a pas d’appareil photo."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Este aparelho não tem câmera."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Este aparelho não tem câmera."
          }
        }
      }
    },
    "cameraCapture.captured": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Foto aufgenommen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Photo taken"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Foto tomada"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Photo prise"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Foto tirada"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Foto tirada"
          }
        }
      }
    },
    "cameraCapture.count": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld von %2$lld Fotos"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld of %2$lld photos"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld de %2$lld fotos"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld sur %2$lld photos"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld de %2$lld fotos"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld de %2$lld fotos"
          }
        }
      }
    },
    "cameraCapture.flash": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Blitz"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Flash"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Flash"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Flash"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Flash"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Flash"
          }
        }
      }
    },
    "cameraCapture.flashAuto": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Automatisch"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Automatic"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Automático"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Automatique"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Automático"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Automático"
          }
        }
      }
    },
    "cameraCapture.flashOff": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Aus"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Off"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Desactivado"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Désactivé"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Desligado"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Desligado"
          }
        }
      }
    },
    "cameraCapture.flashOn": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "An"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "On"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Activado"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Activé"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Ligado"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Ligado"
          }
        }
      }
    },
    "cameraCapture.flip": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Kamera wechseln"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Switch camera"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Cambiar cámara"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Changer de caméra"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Trocar câmera"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Trocar câmera"
          }
        }
      }
    },
    "cameraCapture.guideDocument": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Dokument in den Rahmen legen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Fit the document inside the frame"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Encuadra el documento en el marco"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Placez le document dans le cadre"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Enquadre o documento na moldura"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Enquadre o documento na moldura"
          }
        }
      }
    },
    "cameraCapture.guideFace": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Gesicht ins Oval halten"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Fit your face inside the oval"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Coloca tu cara dentro del óvalo"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Placez votre visage dans l’ovale"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Posicione o rosto dentro do oval"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Posicione o rosto dentro do oval"
          }
        }
      }
    },
    "cameraCapture.removePhoto": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Foto %1$lld entfernen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Remove photo %1$lld"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Quitar foto %1$lld"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Retirer la photo %1$lld"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Remover foto %1$lld"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Remover foto %1$lld"
          }
        }
      }
    },
    "cameraCapture.retake": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Neu aufnehmen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Retake"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Repetir"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Reprendre"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Tirar outra"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Tirar outra"
          }
        }
      }
    },
    "cameraCapture.shutter": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Foto aufnehmen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Take photo"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Tomar foto"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Prendre la photo"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Tirar foto"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Tirar foto"
          }
        }
      }
    },
    "cameraCapture.use": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Foto verwenden"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Use photo"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Usar foto"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Utiliser la photo"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Usar foto"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Usar foto"
          }
        }
      }
    },
    "carousel.next": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Nächste Folie"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Next slide"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Diapositiva siguiente"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Diapositive suivante"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Próximo slide"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Próximo slide"
          }
        }
      }
    },
    "carousel.pause": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Diashow anhalten"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Pause slideshow"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Pausar presentación"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Mettre le diaporama en pause"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Pausar apresentação"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Pausar apresentação"
          }
        }
      }
    },
    "carousel.play": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Diashow abspielen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Play slideshow"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Reproducir presentación"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Lancer le diaporama"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Reproduzir apresentação"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Reproduzir apresentação"
          }
        }
      }
    },
    "carousel.previous": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Vorherige Folie"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Previous slide"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Diapositiva anterior"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Diapositive précédente"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Slide anterior"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Slide anterior"
          }
        }
      }
    },
    "carousel.slide": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Folie %1$lld von %2$lld"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Slide %1$lld of %2$lld"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Diapositiva %1$lld de %2$lld"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Diapositive %1$lld sur %2$lld"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Slide %1$lld de %2$lld"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Slide %1$lld de %2$lld"
          }
        }
      }
    },
    "chat.failed": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Nicht gesendet"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Not sent"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No enviado"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Non envoyé"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Não enviada"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Não enviada"
          }
        }
      }
    },
    "chat.newMessages": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Neue Nachrichten"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "New messages"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Mensajes nuevos"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Nouveaux messages"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Novas mensagens"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Novas mensagens"
          }
        }
      }
    },
    "chat.placeholder": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Nachricht"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Message"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Mensaje"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Message"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Mensagem"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Mensagem"
          }
        }
      }
    },
    "chat.read": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Gelesen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Read"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Leído"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Lu"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Lida"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Lida"
          }
        }
      }
    },
    "chat.send": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Senden"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Send"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Enviar"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Envoyer"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Enviar"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Enviar"
          }
        }
      }
    },
    "chat.sending": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Wird gesendet"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Sending"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Enviando"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Envoi"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Enviando"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Enviando"
          }
        }
      }
    },
    "chat.sent": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Gesendet"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Sent"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Enviado"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Envoyé"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Enviada"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Enviada"
          }
        }
      }
    },
    "chat.typingOne": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ schreibt…"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ is typing…"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ está escribiendo…"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ est en train d’écrire…"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ está digitando…"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ está digitando…"
          }
        }
      }
    },
    "chat.typingSeveral": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ und %2$lld weitere schreiben…"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ and %2$lld others are typing…"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ y %2$lld más están escribiendo…"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ et %2$lld autres sont en train d’écrire…"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ e mais %2$lld estão digitando…"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ e mais %2$lld estão digitando…"
          }
        }
      }
    },
    "chat.typingTwo": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ und %2$@ schreiben…"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ and %2$@ are typing…"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ y %2$@ están escribiendo…"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ et %2$@ sont en train d’écrire…"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ e %2$@ estão digitando…"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ e %2$@ estão digitando…"
          }
        }
      }
    },
    "chat.you": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Sie"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "You"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Tú"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Vous"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Você"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Você"
          }
        }
      }
    },
    "checkbox.checked": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Aktiviert"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Checked"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Marcado"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Coché"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Marcado"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Marcado"
          }
        }
      }
    },
    "checkbox.mixed": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Teilweise"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Mixed"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Mixto"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Partiel"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Misto"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Misto"
          }
        }
      }
    },
    "checkbox.unchecked": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Nicht aktiviert"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Not checked"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Sin marcar"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Non coché"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Desmarcado"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Desmarcado"
          }
        }
      }
    },
    "checklist.done": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Erledigt"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Done"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Completado"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Terminé"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Concluído"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Concluído"
          }
        }
      }
    },
    "checklist.hideCompleted": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Erledigte ausblenden"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Hide completed"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Ocultar completados"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Masquer les éléments terminés"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Ocultar concluídos"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Ocultar concluídos"
          }
        }
      }
    },
    "checklist.progress": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld von %2$lld erledigt"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld of %2$lld complete"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld de %2$lld completados"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld sur %2$lld terminés"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld de %2$lld concluídos"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld de %2$lld concluídos"
          }
        }
      }
    },
    "checklist.showCompleted": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Erledigte anzeigen (%1$lld)"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Show completed (%1$lld)"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Mostrar completados (%1$lld)"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Afficher les éléments terminés (%1$lld)"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Mostrar concluídos (%1$lld)"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Mostrar concluídos (%1$lld)"
          }
        }
      }
    },
    "chip.valueFormat": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@: %2$@"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@: %2$@"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@: %2$@"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ : %2$@"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@: %2$@"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@: %2$@"
          }
        }
      }
    },
    "collapsible.collapsed": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Eingeklappt"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Collapsed"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Contraído"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Réduit"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Recolhido"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Recolhido"
          }
        }
      }
    },
    "collapsible.expanded": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Ausgeklappt"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Expanded"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Expandido"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Développé"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Expandido"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Expandido"
          }
        }
      }
    },
    "colorPicker.brightness": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Helligkeit"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Brightness"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Brillo"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Luminosité"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Brilho"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Brilho"
          }
        }
      }
    },
    "colorPicker.custom": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Eigene Farbe"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Custom colour"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Color personalizado"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Couleur personnalisée"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Cor personalizada"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Cor personalizada"
          }
        }
      }
    },
    "colorPicker.hue": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Farbton"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Hue"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Tono"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Teinte"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Matiz"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Matiz"
          }
        }
      }
    },
    "colorPicker.saturation": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Sättigung"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Saturation"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Saturación"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Saturation"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Saturação"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Saturação"
          }
        }
      }
    },
    "colorPicker.transparent": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Transparent"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Transparent"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Transparente"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Transparent"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Transparente"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Transparente"
          }
        }
      }
    },
    "common.apply": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Anwenden"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Apply"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Aplicar"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Appliquer"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Aplicar"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Aplicar"
          }
        }
      }
    },
    "common.back": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Zurück"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Back"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Atrás"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Retour"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Voltar"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Voltar"
          }
        }
      }
    },
    "common.cancel": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Abbrechen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Cancel"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Cancelar"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Annuler"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Cancelar"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Cancelar"
          }
        }
      }
    },
    "common.clear": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Leeren"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Clear"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Limpiar"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Effacer"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Limpar"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Limpar"
          }
        }
      }
    },
    "common.close": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Schließen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Close"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Cerrar"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Fermer"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Fechar"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Fechar"
          }
        }
      }
    },
    "common.copied": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Kopiert"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Copied"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Copiado"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Copié"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Copiado"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Copiado"
          }
        }
      }
    },
    "common.copy": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Kopieren"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Copy"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Copiar"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Copier"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Copiar"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Copiar"
          }
        }
      }
    },
    "common.copyValue": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ kopieren"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Copy %1$@"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Copiar %1$@"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Copier %1$@"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Copiar %1$@"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Copiar %1$@"
          }
        }
      }
    },
    "common.done": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Fertig"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Done"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Listo"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Terminé"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Concluído"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Concluído"
          }
        }
      }
    },
    "common.from": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Ab %1$@"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "From %1$@"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Desde %1$@"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "À partir de %1$@"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "A partir de %1$@"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "A partir de %1$@"
          }
        }
      }
    },
    "common.ok": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "OK"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "OK"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Aceptar"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "OK"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "OK"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "OK"
          }
        }
      }
    },
    "common.optional": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "(optional)"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "(optional)"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "(opcional)"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "(facultatif)"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "(opcional)"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "(opcional)"
          }
        }
      }
    },
    "common.progress": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Fortschritt"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Progress"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Progreso"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Progression"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Progresso"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Progresso"
          }
        }
      }
    },
    "common.retry": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Erneut versuchen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Try again"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Reintentar"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Réessayer"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Tentar novamente"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Tentar novamente"
          }
        }
      }
    },
    "common.upTo": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Bis %1$@"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Up to %1$@"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Hasta %1$@"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Jusqu’à %1$@"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Até %1$@"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Até %1$@"
          }
        }
      }
    },
    "confirm.acknowledgeBlocked": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Bestätigen Sie die Erklärung oben, um fortzufahren."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Tick the statement above to continue."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Marca la declaración de arriba para continuar."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Cochez la déclaration ci-dessus pour continuer."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Marque a declaração acima para continuar."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Marque a declaração acima para continuar."
          }
        }
      }
    },
    "confirm.error": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Das hat nicht funktioniert. Versuchen Sie es erneut."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "That did not work. Try again."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No funcionó. Inténtalo de nuevo."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Cela n’a pas fonctionné. Réessayez."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Não deu certo. Tente de novo."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Não deu certo. Tente de novo."
          }
        }
      }
    },
    "confirm.otpBlocked": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Geben Sie den vollständigen Code ein, um fortzufahren."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Enter the whole code to continue."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Escribe el código completo para continuar."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Saisissez le code complet pour continuer."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Digite o código inteiro para continuar."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Digite o código inteiro para continuar."
          }
        }
      }
    },
    "confirm.otpLabel": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Einmalcode"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "One-time code"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Código de un solo uso"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Code à usage unique"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Código de uso único"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Código de uso único"
          }
        }
      }
    },
    "confirm.passwordBlocked": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Geben Sie Ihr Passwort ein, um fortzufahren."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Enter your password to continue."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Escribe tu contraseña para continuar."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Saisissez votre mot de passe pour continuer."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Digite sua senha para continuar."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Digite sua senha para continuar."
          }
        }
      }
    },
    "confirm.passwordLabel": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Passwort"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Password"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Contraseña"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Mot de passe"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Senha"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Senha"
          }
        }
      }
    },
    "confirm.passwordPlaceholder": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Ihr Passwort"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Your password"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Tu contraseña"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Votre mot de passe"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Sua senha"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Sua senha"
          }
        }
      }
    },
    "confirm.typedBlocked": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Geben Sie %1$@ exakt ein, um fortzufahren."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Type %1$@ exactly to continue."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Escribe %1$@ exactamente para continuar."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Saisissez %1$@ à l’identique pour continuer."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Digite %1$@ exatamente para continuar."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Digite %1$@ exatamente para continuar."
          }
        }
      }
    },
    "confirm.typedLabel": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Geben Sie zur Bestätigung %1$@ ein"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Type %1$@ to confirm"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Escribe %1$@ para confirmar"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Saisissez %1$@ pour confirmer"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Digite %1$@ para confirmar"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Digite %1$@ para confirmar"
          }
        }
      }
    },
    "connection.queued": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Was Sie senden, geht raus, sobald Sie wieder online sind."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "What you send goes out when you are back online."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Lo que envíes saldrá cuando vuelva la conexión."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Ce que vous envoyez partira au retour de la connexion."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "O que você enviar sai quando a conexão voltar."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "O que você enviar sai quando a conexão voltar."
          }
        }
      }
    },
    "connection.reconnecting": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Neu verbinden…"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Reconnecting…"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Reconectando…"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Reconnexion…"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Reconectando…"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Reconectando…"
          }
        }
      }
    },
    "currencyInput.toggleSign": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Vorzeichen wechseln"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Change sign"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Cambiar signo"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Changer le signe"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Trocar sinal"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Trocar sinal"
          }
        }
      }
    },
    "database.errors.cursor_expired": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Diese Liste hat sich seit dem Öffnen geändert. Kehren Sie zur ersten Seite zurück."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "This list changed since it was opened. Go back to the first page."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Esta lista cambió desde que se abrió. Vuelve a la primera página."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Cette liste a changé depuis son ouverture. Revenez à la première page."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Esta lista mudou desde que foi aberta. Volte para a primeira página."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Esta lista mudou desde que foi aberta. Volte para a primeira página."
          }
        }
      }
    },
    "database.errors.cursor_sort_mismatch": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Die Reihenfolge dieser Liste hat sich geändert. Kehren Sie zur ersten Seite zurück."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "The order of this list changed. Go back to the first page."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "El orden de esta lista cambió. Vuelve a la primera página."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "L’ordre de cette liste a changé. Revenez à la première page."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "A ordem desta lista mudou. Volte para a primeira página."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "A ordem desta lista mudou. Volte para a primeira página."
          }
        }
      }
    },
    "database.errors.duplicate_key": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Das existiert bereits."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "This already exists."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Esto ya existe."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Cet élément existe déjà."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Isto já existe."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Isto já existe."
          }
        }
      }
    },
    "database.errors.invalid_cursor": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Diese Seite der Liste ist ungültig. Kehren Sie zur ersten Seite zurück."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "This page of the list is not valid. Go back to the first page."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Esta página de la lista no es válida. Vuelve a la primera página."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Cette page de la liste n’est pas valide. Revenez à la première page."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Esta página da lista não é válida. Volte para a primeira página."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Esta página da lista não é válida. Volte para a primeira página."
          }
        }
      }
    },
    "database.errors.stale_record": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Jemand anderes hat dies geändert, während Sie es bearbeitet haben. Laden Sie neu, um die aktuelle Version zu sehen."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Someone else changed this while you were editing it. Reload to see the latest version."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Alguien cambió esto mientras lo editabas. Recarga para ver la versión más reciente."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Quelqu’un d’autre a modifié cet élément pendant que vous le modifiiez. Rechargez pour voir la dernière version."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Outra pessoa alterou isto enquanto você editava. Recarregue para ver a versão mais recente."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Outra pessoa alterou isto enquanto você editava. Recarregue para ver a versão mais recente."
          }
        }
      }
    },
    "database.errors.transaction_conflict": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Das konnte nicht gespeichert werden, weil sich gleichzeitig etwas geändert hat. Versuchen Sie es erneut."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "This could not be saved because something changed at the same time. Try again."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No se pudo guardar porque algo cambió al mismo tiempo. Inténtalo de nuevo."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Impossible d’enregistrer, car quelque chose a changé au même moment. Réessayez."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Não foi possível salvar porque algo mudou ao mesmo tempo. Tente novamente."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Não foi possível salvar porque algo mudou ao mesmo tempo. Tente novamente."
          }
        }
      }
    },
    "dateInput.clear": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Datum löschen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Clear date"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Borrar fecha"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Effacer la date"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Limpar data"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Limpar data"
          }
        }
      }
    },
    "dateInput.open": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Kalender öffnen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Open calendar"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Abrir calendario"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Ouvrir le calendrier"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Abrir calendário"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Abrir calendário"
          }
        }
      }
    },
    "dateRangeInput.range": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ bis %2$@"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ to %2$@"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ a %2$@"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ au %2$@"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ até %2$@"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ até %2$@"
          }
        }
      }
    },
    "dateText.today": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Heute"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Today"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Hoy"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Aujourd’hui"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Hoje"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Hoje"
          }
        }
      }
    },
    "dateText.tomorrow": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Morgen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Tomorrow"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Mañana"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Demain"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Amanhã"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Amanhã"
          }
        }
      }
    },
    "dateText.yesterday": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Gestern"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Yesterday"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Ayer"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Hier"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Ontem"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Ontem"
          }
        }
      }
    },
    "deviceAccess.allow": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Erlauben"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Allow"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Permitir"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Autoriser"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Permitir"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Permitir"
          }
        }
      }
    },
    "deviceAccess.camera.blocked": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Der Kamerazugriff ist aus. Aktivieren Sie ihn in den Geräteeinstellungen."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Camera access is off. Turn it on in the device settings."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "El acceso a la cámara está desactivado. Actívalo en la configuración del dispositivo."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "L’accès à l’appareil photo est désactivé. Activez-le dans les réglages de l’appareil."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "O acesso à câmera está desligado. Ative nas configurações do aparelho."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "O acesso à câmera está desligado. Ative nas configurações do aparelho."
          }
        }
      }
    },
    "deviceAccess.camera.description": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Nutzen Sie die Kamera, um Dokumente zu fotografieren und Codes zu scannen, ohne die App zu verlassen."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Use the camera to photograph documents and scan codes without leaving the app."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Usa la cámara para fotografiar documentos y leer códigos sin salir de la app."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Utilisez l’appareil photo pour photographier des documents et lire des codes sans quitter l’app."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Use a câmera para fotografar documentos e ler códigos sem sair do app."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Use a câmera para fotografar documentos e ler códigos sem sair do app."
          }
        }
      }
    },
    "deviceAccess.camera.title": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Kamerazugriff erlauben"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Allow camera access"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Permitir el uso de la cámara"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Autoriser l’appareil photo"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Permitir o uso da câmera"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Permitir o uso da câmera"
          }
        }
      }
    },
    "deviceAccess.granted": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Zugriff erlaubt"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Access allowed"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Acceso permitido"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Accès autorisé"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Acesso permitido"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Acesso permitido"
          }
        }
      }
    },
    "deviceAccess.location.blocked": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Der Standortzugriff ist aus. Aktivieren Sie ihn in den Geräteeinstellungen."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Location access is off. Turn it on in the device settings."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "El acceso a la ubicación está desactivado. Actívalo en la configuración del dispositivo."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "L’accès à la position est désactivé. Activez-le dans les réglages de l’appareil."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "O acesso à localização está desligado. Ative nas configurações do aparelho."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "O acesso à localização está desligado. Ative nas configurações do aparelho."
          }
        }
      }
    },
    "deviceAccess.location.description": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Wir zeigen Ihnen auf der Karte, was in Ihrer Nähe ist, während Sie die App nutzen."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "We show what is near you on the map while you use the app."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Mostramos en el mapa lo que está cerca de ti mientras usas la app."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Nous affichons sur la carte ce qui est près de vous pendant que vous utilisez l’app."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Mostramos no mapa o que está perto de você enquanto usa o app."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Mostramos no mapa o que está perto de você enquanto usa o app."
          }
        }
      }
    },
    "deviceAccess.location.title": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Standortzugriff erlauben"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Allow location access"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Permitir el uso de la ubicación"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Autoriser la localisation"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Permitir o uso da localização"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Permitir o uso da localização"
          }
        }
      }
    },
    "deviceAccess.notNow": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Jetzt nicht"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Not now"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Ahora no"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Pas maintenant"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Agora não"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Agora não"
          }
        }
      }
    },
    "deviceAccess.notifications.blocked": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Benachrichtigungen sind aus. Aktivieren Sie sie in den Geräteeinstellungen."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Notifications are off. Turn them on in the device settings."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Las notificaciones están desactivadas. Actívalas en la configuración del dispositivo."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Les notifications sont désactivées. Activez-les dans les réglages de l’appareil."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "As notificações estão desligadas. Ative nas configurações do aparelho."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "As notificações estão desligadas. Ative nas configurações do aparelho."
          }
        }
      }
    },
    "deviceAccess.notifications.description": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Erhalten Sie Infos zu Bestellungen, Nachrichten und Erinnerungen, sobald sie eintreffen."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Get updates on orders, messages and reminders as they happen."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Recibe avisos de pedidos, mensajes y recordatorios en cuanto ocurran."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Recevez des nouvelles sur les commandes, les messages et les rappels dès qu’ils arrivent."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Receba avisos de pedidos, mensagens e lembretes assim que acontecerem."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Receba avisos de pedidos, mensagens e lembretes assim que acontecerem."
          }
        }
      }
    },
    "deviceAccess.notifications.title": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Benachrichtigungen aktivieren"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Turn on notifications"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Activar notificaciones"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Activer les notifications"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Ativar notificações"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Ativar notificações"
          }
        }
      }
    },
    "deviceAccess.openSettings": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Einstellungen öffnen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Open settings"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Abrir configuración"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Ouvrir les réglages"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Abrir configurações"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Abrir configurações"
          }
        }
      }
    },
    "deviceAccess.unavailable": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Dieses Gerät hat diese Funktion nicht."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "This device does not have this feature."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Este dispositivo no tiene esta función."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Cet appareil n’a pas cette fonction."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Este aparelho não tem esse recurso."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Este aparelho não tem esse recurso."
          }
        }
      }
    },
    "disabledReason.unavailable": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Nicht verfügbar"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Unavailable"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No disponible"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Indisponible"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Indisponível"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Indisponível"
          }
        }
      }
    },
    "errorText.unexpected": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Etwas ist schiefgelaufen. Versuchen Sie es erneut."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Something went wrong. Try again."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Algo salió mal. Inténtalo de nuevo."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Un problème est survenu. Réessayez."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Algo deu errado. Tente novamente."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Algo deu errado. Tente novamente."
          }
        }
      }
    },
    "errorText.unprocessableEntity": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Das ist gerade nicht möglich."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "This cannot be done right now."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No es posible hacer esto ahora."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Impossible de le faire pour le moment."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Não é possível fazer isso agora."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Não é possível fazer isso agora."
          }
        }
      }
    },
    "field.required": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Pflichtfeld"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "required"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "obligatorio"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "obligatoire"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "obrigatório"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "obrigatório"
          }
        }
      }
    },
    "filePicker.files": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Datei wählen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Choose file"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Elegir archivo"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Choisir un fichier"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Escolher arquivo"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Escolher arquivo"
          }
        }
      }
    },
    "filePicker.library": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Aus der Mediathek wählen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Choose from library"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Elegir de la galería"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Choisir dans la photothèque"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Escolher da galeria"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Escolher da galeria"
          }
        }
      }
    },
    "filePicker.recordVideo": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Video aufnehmen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Record video"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Grabar video"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Filmer une vidéo"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Gravar vídeo"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Gravar vídeo"
          }
        }
      }
    },
    "filePicker.takePhoto": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Foto aufnehmen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Take photo"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Tomar foto"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Prendre une photo"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Tirar foto"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Tirar foto"
          }
        }
      }
    },
    "i18n.errors.loader_timeout": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Das Laden hat zu lange gedauert. Versuchen Sie es erneut."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "This took too long to load. Try again."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Esto tardó demasiado en cargar. Inténtalo de nuevo."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Le chargement a pris trop de temps. Réessayez."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Isto demorou demais para carregar. Tente novamente."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Isto demorou demais para carregar. Tente novamente."
          }
        }
      }
    },
    "i18n.errors.message_failed": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Etwas ist schiefgelaufen. Versuchen Sie es erneut."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Something went wrong. Try again."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Algo salió mal. Inténtalo de nuevo."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Une erreur est survenue. Réessayez."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Algo deu errado. Tente novamente."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Algo deu errado. Tente novamente."
          }
        }
      }
    },
    "i18n.errors.messages_invalid": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Etwas ist schiefgelaufen. Versuchen Sie es erneut."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Something went wrong. Try again."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Algo salió mal. Inténtalo de nuevo."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Une erreur est survenue. Réessayez."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Algo deu errado. Tente novamente."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Algo deu errado. Tente novamente."
          }
        }
      }
    },
    "indicator.count": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld neu"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld new"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld nuevos"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld nouveaux"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld novos"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld novos"
          }
        }
      }
    },
    "indicator.dot": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Neu"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "New"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Novedad"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Nouveau"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Novidade"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Novidade"
          }
        }
      }
    },
    "indicator.overflow": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld+"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld+"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld+"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld+"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld+"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld+"
          }
        }
      }
    },
    "input.counter": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld von %2$lld Zeichen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld of %2$lld characters"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld de %2$lld caracteres"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld sur %2$lld caractères"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld de %2$lld caracteres"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld de %2$lld caracteres"
          }
        }
      }
    },
    "list.empty": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Keine Daten gefunden"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "No data found"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No se encontraron datos"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Aucune donnée trouvée"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Nenhum dado encontrado"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Nenhum dado encontrado"
          }
        }
      }
    },
    "list.emptyDescription": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Sobald es etwas anzuzeigen gibt, erscheint es hier."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "When there is something to show, it appears here."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Cuando haya algo para mostrar, aparecerá aquí."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Dès qu’il y aura quelque chose à afficher, cela apparaîtra ici."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Quando houver algo para mostrar, aparece aqui."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Quando houver algo para mostrar, aparece aqui."
          }
        }
      }
    },
    "list.error": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Die Daten konnten nicht geladen werden"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "The data could not be loaded"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No se pudieron cargar los datos"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Impossible de charger les données"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Não foi possível carregar os dados"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Não foi possível carregar os dados"
          }
        }
      }
    },
    "list.errorDescription": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Prüfen Sie Ihre Verbindung und versuchen Sie es erneut."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Check your connection and try again."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Revisa tu conexión e inténtalo de nuevo."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Vérifiez votre connexion et réessayez."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Verifique sua conexão e tente de novo."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Verifique sua conexão e tente de novo."
          }
        }
      }
    },
    "list.loadMore": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Mehr laden"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Load more"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Cargar más"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Charger plus"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Carregar mais"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Carregar mais"
          }
        }
      }
    },
    "loader.loading": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Wird geladen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Loading"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Cargando"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Chargement"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Carregando"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Carregando"
          }
        }
      }
    },
    "mapView.error": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Die Karte konnte nicht geladen werden"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "The map could not be loaded"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No se pudo cargar el mapa"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Impossible de charger la carte"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Não foi possível carregar o mapa"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Não foi possível carregar o mapa"
          }
        }
      }
    },
    "mapView.loading": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Karte wird geladen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Loading map"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Cargando mapa"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Chargement de la carte"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Carregando mapa"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Carregando mapa"
          }
        }
      }
    },
    "mapView.myLocation": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Meinen Standort anzeigen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Show my location"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Mostrar mi ubicación"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Afficher ma position"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Mostrar minha localização"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Mostrar minha localização"
          }
        }
      }
    },
    "mapView.toggleAttribution": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Kartenquellen anzeigen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Show map attribution"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Mostrar atribución del mapa"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Afficher l’attribution de la carte"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Mostrar atribuição do mapa"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Mostrar atribuição do mapa"
          }
        }
      }
    },
    "mapView.zoomIn": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Vergrößern"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Zoom in"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Acercar"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Zoom avant"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Aproximar"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Aproximar"
          }
        }
      }
    },
    "mapView.zoomOut": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Verkleinern"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Zoom out"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Alejar"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Zoom arrière"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Afastar"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Afastar"
          }
        }
      }
    },
    "molda.enums.unknown": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Sonstiges"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Other"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Otro"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Autre"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Outro"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Outro"
          }
        }
      }
    },
    "notFound.reason": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Das gibt es nicht mehr oder es ist für Sie nicht verfügbar."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "This no longer exists or is not available to you."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Esto ya no existe o no está disponible para ti."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Cet élément n’existe plus ou ne vous est pas accessible."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Isto não existe mais ou não está disponível para você."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Isto não existe mais ou não está disponível para você."
          }
        }
      }
    },
    "notFound.title": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Nicht gefunden"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Not found"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No encontrado"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Introuvable"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Não encontrado"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Não encontrado"
          }
        }
      }
    },
    "notificationSettings.channelOff": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Aus"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Off"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Desactivada"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Désactivée"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Desligada"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Desligada"
          }
        }
      }
    },
    "notificationSettings.channelOn": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "An"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "On"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Activada"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Activée"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Ligada"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Ligada"
          }
        }
      }
    },
    "notificationSettings.channels": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Benachrichtigungsarten"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Notification types"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Tipos de notificación"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Types de notification"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Tipos de notificação"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Tipos de notificação"
          }
        }
      }
    },
    "notificationSettings.enable": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Benachrichtigungen aktivieren"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Turn on notifications"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Activar notificaciones"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Activer les notifications"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Ativar notificações"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Ativar notificações"
          }
        }
      }
    },
    "notificationSettings.manage": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "In Einstellungen verwalten"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Manage in settings"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Gestionar en configuración"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Gérer dans les réglages"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Gerenciar nas configurações"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Gerenciar nas configurações"
          }
        }
      }
    },
    "notificationSettings.notAsked": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Nicht aktiviert"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Not turned on"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No activadas"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Non activées"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Não ativadas"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Não ativadas"
          }
        }
      }
    },
    "notificationSettings.off": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Deaktiviert"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Off"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Desactivadas"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Désactivées"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Desativadas"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Desativadas"
          }
        }
      }
    },
    "notificationSettings.on": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Aktiviert"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "On"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Activadas"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Activées"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Ativadas"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Ativadas"
          }
        }
      }
    },
    "notificationSettings.permission": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Berechtigung"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Permission"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Permiso"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Autorisation"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Permissão"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Permissão"
          }
        }
      }
    },
    "notificationSettings.quiet": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Stille Zustellung"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Delivered quietly"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Entrega silenciosa"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Réception silencieuse"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Entrega silenciosa"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Entrega silenciosa"
          }
        }
      }
    },
    "notifications.empty": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Sie sind auf dem neuesten Stand"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "You're all caught up"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Estás al día"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Vous êtes à jour"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Tudo em dia"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Tudo em dia"
          }
        }
      }
    },
    "notifications.emptyDescription": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Neue Benachrichtigungen erscheinen hier."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "New notifications will appear here."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Las nuevas notificaciones aparecerán aquí."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Les nouvelles notifications apparaîtront ici."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Novas notificações aparecem aqui."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Novas notificações aparecem aqui."
          }
        }
      }
    },
    "notifications.markAllRead": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Alle als gelesen markieren"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Mark all as read"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Marcar todas como leídas"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Tout marquer comme lu"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Marcar todas como lidas"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Marcar todas como lidas"
          }
        }
      }
    },
    "notifications.markRead": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Als gelesen markieren"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Mark as read"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Marcar como leída"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Marquer comme lue"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Marcar como lida"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Marcar como lida"
          }
        }
      }
    },
    "notifications.markUnread": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Als ungelesen markieren"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Mark as unread"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Marcar como no leída"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Marquer comme non lue"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Marcar como não lida"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Marcar como não lida"
          }
        }
      }
    },
    "notifications.title": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Benachrichtigungen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Notifications"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Notificaciones"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Notifications"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Notificações"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Notificações"
          }
        }
      }
    },
    "notifications.today": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Heute"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Today"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Hoy"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Aujourd’hui"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Hoje"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Hoje"
          }
        }
      }
    },
    "notifications.trigger": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "variations": {
            "plural": {
              "one": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Benachrichtigungen, %1$lld ungelesen"
                }
              },
              "other": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Benachrichtigungen, %1$lld ungelesen"
                }
              },
              "zero": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Benachrichtigungen"
                }
              }
            }
          }
        },
        "en": {
          "variations": {
            "plural": {
              "one": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Notifications, %1$lld unread"
                }
              },
              "other": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Notifications, %1$lld unread"
                }
              },
              "zero": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Notifications"
                }
              }
            }
          }
        },
        "es": {
          "variations": {
            "plural": {
              "many": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Notificaciones, %1$lld no leídas"
                }
              },
              "one": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Notificaciones, %1$lld no leída"
                }
              },
              "other": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Notificaciones, %1$lld no leídas"
                }
              },
              "zero": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Notificaciones"
                }
              }
            }
          }
        },
        "fr": {
          "variations": {
            "plural": {
              "many": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Notifications, %1$lld non lues"
                }
              },
              "one": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Notifications, %1$lld non lue"
                }
              },
              "other": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Notifications, %1$lld non lues"
                }
              },
              "zero": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Notifications"
                }
              }
            }
          }
        },
        "pt": {
          "variations": {
            "plural": {
              "many": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Notificações, %1$lld não lidas"
                }
              },
              "one": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Notificações, %1$lld não lida"
                }
              },
              "other": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Notificações, %1$lld não lidas"
                }
              },
              "zero": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Notificações"
                }
              }
            }
          }
        },
        "pt-BR": {
          "variations": {
            "plural": {
              "many": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Notificações, %1$lld não lidas"
                }
              },
              "one": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Notificações, %1$lld não lida"
                }
              },
              "other": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Notificações, %1$lld não lidas"
                }
              },
              "zero": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Notificações"
                }
              }
            }
          }
        }
      }
    },
    "notifications.unread": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Ungelesen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Unread"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No leída"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Non lue"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Não lida"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Não lida"
          }
        }
      }
    },
    "notifications.yesterday": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Gestern"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Yesterday"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Ayer"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Hier"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Ontem"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Ontem"
          }
        }
      }
    },
    "numberInput.decrease": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Verringern"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Decrease"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Disminuir"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Diminuer"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Diminuir"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Diminuir"
          }
        }
      }
    },
    "numberInput.increase": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Erhöhen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Increase"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Aumentar"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Augmenter"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Aumentar"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Aumentar"
          }
        }
      }
    },
    "oauth.errors.invalid_grant": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Diese Anmeldung ist abgelaufen. Beginnen Sie erneut in der Anwendung."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "This sign-in expired. Start again from the application."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Este inicio de sesión caducó. Empieza de nuevo desde la aplicación."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Cette connexion a expiré. Recommencez depuis l’application."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Esta entrada expirou. Comece de novo a partir do aplicativo."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Esta entrada expirou. Comece de novo a partir do aplicativo."
          }
        }
      }
    },
    "oauth.errors.invalid_request": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Dieser Anmeldelink ist ungültig. Öffnen Sie die Anwendung und melden Sie sich dort an."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "This sign-in link is not valid. Open the application and sign in from there."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Este enlace de inicio de sesión no es válido. Abre la aplicación e inicia sesión desde allí."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Ce lien de connexion n’est pas valide. Ouvrez l’application et connectez-vous depuis celle-ci."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Este link de entrada não é válido. Abra o aplicativo e entre por lá."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Este link de entrada não é válido. Abra o aplicativo e entre por lá."
          }
        }
      }
    },
    "offline.description": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Sie sind offline. Was Sie sehen, ist vielleicht veraltet."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "You are offline. What you see may be out of date."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No tienes internet. Lo que ves puede estar desactualizado."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Vous êtes hors ligne. Ce que vous voyez n’est peut-être pas à jour."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Você está sem internet. O que aparece pode estar desatualizado."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Você está sem internet. O que aparece pode estar desatualizado."
          }
        }
      }
    },
    "offline.title": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Keine Verbindung"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "No connection"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Sin conexión"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Pas de connexion"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Sem conexão"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Sem conexão"
          }
        }
      }
    },
    "offline.updatedAt": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Aktualisiert um %1$@"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Updated at %1$@"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Actualizado a las %1$@"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Mis à jour à %1$@"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Atualizado às %1$@"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Atualizado às %1$@"
          }
        }
      }
    },
    "otpInput.label": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Einmalcode"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "One-time code"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Código de un solo uso"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Code à usage unique"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Código de uso único"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Código de uso único"
          }
        }
      }
    },
    "otpInput.resend": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Code erneut senden"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Resend code"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Reenviar código"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Renvoyer le code"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Reenviar código"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Reenviar código"
          }
        }
      }
    },
    "otpInput.resendIn": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Erneut senden in %1$@"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Resend in %1$@"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Reenviar en %1$@"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Renvoi dans %1$@"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Reenviar em %1$@"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Reenviar em %1$@"
          }
        }
      }
    },
    "passwordInput.hide": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Passwort ausblenden"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Hide password"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Ocultar contraseña"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Masquer le mot de passe"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Ocultar senha"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Ocultar senha"
          }
        }
      }
    },
    "passwordInput.medium": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Mittel"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Medium"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Media"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Moyen"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Média"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Média"
          }
        }
      }
    },
    "passwordInput.rules.digit": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Eine Zahl"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "A number"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Un número"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Un chiffre"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Um número"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Um número"
          }
        }
      }
    },
    "passwordInput.rules.lowercase": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Ein Kleinbuchstabe"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "A lowercase letter"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Una letra minúscula"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Une lettre minuscule"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Uma letra minúscula"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Uma letra minúscula"
          }
        }
      }
    },
    "passwordInput.rules.minLength": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Mindestens %1$lld Zeichen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "At least %1$lld characters"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Al menos %1$lld caracteres"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Au moins %1$lld caractères"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Pelo menos %1$lld caracteres"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Pelo menos %1$lld caracteres"
          }
        }
      }
    },
    "passwordInput.rules.special": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Ein Sonderzeichen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "A special character"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Un carácter especial"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Un caractère spécial"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Um caractere especial"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Um caractere especial"
          }
        }
      }
    },
    "passwordInput.rules.uppercase": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Ein Großbuchstabe"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "An uppercase letter"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Una letra mayúscula"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Une lettre majuscule"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Uma letra maiúscula"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Uma letra maiúscula"
          }
        }
      }
    },
    "passwordInput.show": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Passwort anzeigen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Show password"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Mostrar contraseña"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Afficher le mot de passe"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Mostrar senha"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Mostrar senha"
          }
        }
      }
    },
    "passwordInput.strong": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Stark"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Strong"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Fuerte"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Fort"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Forte"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Forte"
          }
        }
      }
    },
    "passwordInput.veryStrong": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Sehr stark"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Very strong"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Muy fuerte"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Très fort"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Muito forte"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Muito forte"
          }
        }
      }
    },
    "passwordInput.veryWeak": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Sehr schwach"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Very weak"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Muy débil"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Très faible"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Muito fraca"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Muito fraca"
          }
        }
      }
    },
    "passwordInput.weak": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Schwach"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Weak"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Débil"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Faible"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Fraca"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Fraca"
          }
        }
      }
    },
    "phoneInput.choose": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Land wählen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Choose a country"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Elige el país"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Choisissez le pays"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Escolha o país"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Escolha o país"
          }
        }
      }
    },
    "phoneInput.selectedCountry": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Land: %1$@"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Country: %1$@"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "País: %1$@"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Pays : %1$@"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "País: %1$@"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "País: %1$@"
          }
        }
      }
    },
    "phoneText.call": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Anrufen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Call"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Llamar"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Appeler"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Ligar"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Ligar"
          }
        }
      }
    },
    "phoneText.whatsapp": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "In WhatsApp öffnen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Open in WhatsApp"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Abrir en WhatsApp"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Ouvrir dans WhatsApp"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Abrir no WhatsApp"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Abrir no WhatsApp"
          }
        }
      }
    },
    "postal_address.errors.country_not_supported": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Postleitzahlen dieses Landes können nicht gesucht werden. Geben Sie die Adresse ein."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Postal codes of this country cannot be looked up. Fill in the address."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Los códigos postales de este país no se pueden consultar. Completa la dirección."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Les codes postaux de ce pays ne peuvent pas être recherchés. Remplissez l’adresse."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Os CEPs deste país não podem ser consultados. Preencha o endereço."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Os CEPs deste país não podem ser consultados. Preencha o endereço."
          }
        }
      }
    },
    "postal_address.errors.not_found": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Zu dieser Postleitzahl wurde keine Adresse gefunden. Prüfen Sie sie und versuchen Sie es erneut."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "No address was found for this postal code. Check it and try again."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No se encontró ninguna dirección para este código postal. Revísalo e inténtalo de nuevo."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Aucune adresse n’a été trouvée pour ce code postal. Vérifiez-le et réessayez."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Nenhum endereço foi encontrado para este CEP. Confira e tente novamente."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Nenhum endereço foi encontrado para este CEP. Confira e tente novamente."
          }
        }
      }
    },
    "postal_address.errors.unavailable": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Die Postleitzahl kann gerade nicht gesucht werden. Geben Sie die Adresse ein."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "The postal code cannot be looked up right now. Fill in the address."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No se puede consultar el código postal en este momento. Completa la dirección."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Le code postal ne peut pas être recherché pour le moment. Remplissez l’adresse."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Não foi possível consultar o CEP agora. Preencha o endereço."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Não foi possível consultar o CEP agora. Preencha o endereço."
          }
        }
      }
    },
    "protected.denied": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Sie haben keine Berechtigung dafür"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "You do not have permission to do this"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No tienes permiso para hacer esto"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Vous n’avez pas l’autorisation de faire cela"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Você não tem permissão para fazer isso"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Você não tem permissão para fazer isso"
          }
        }
      }
    },
    "qrScanner.manualEntry": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Code eingeben oder scannen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Type or scan a code"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Escribe o escanea un código"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Saisissez ou scannez un code"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Digite ou leia um código"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Digite ou leia um código"
          }
        }
      }
    },
    "qrScanner.paused": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Scannen pausiert"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Scanning paused"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Escaneo en pausa"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Scan en pause"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Leitura pausada"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Leitura pausada"
          }
        }
      }
    },
    "qrScanner.scanning": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Richten Sie die Kamera auf einen Code"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Point the camera at a code"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Apunta la cámara a un código"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Pointez la caméra vers un code"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Aponte a câmera para um código"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Aponte a câmera para um código"
          }
        }
      }
    },
    "qrScanner.starting": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Kamera wird gestartet…"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Starting the camera…"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Iniciando la cámara…"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Démarrage de la caméra…"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Iniciando a câmera…"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Iniciando a câmera…"
          }
        }
      }
    },
    "qrScanner.submit": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Code verwenden"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Use code"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Usar código"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Utiliser le code"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Usar código"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Usar código"
          }
        }
      }
    },
    "qrScanner.torch": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Taschenlampe"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Flashlight"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Linterna"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Lampe torche"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Lanterna"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Lanterna"
          }
        }
      }
    },
    "rate_limit.errors.exceeded": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Zu viele Versuche. Warten Sie einen Moment und versuchen Sie es erneut."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Too many attempts. Wait a moment and try again."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Demasiados intentos. Espera un momento e inténtalo de nuevo."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Trop de tentatives. Patientez un instant et réessayez."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Tentativas demais. Aguarde um pouco e tente novamente."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Tentativas demais. Aguarde um pouco e tente novamente."
          }
        }
      }
    },
    "rating.value": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ von %2$lld Sternen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ of %2$lld stars"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ de %2$lld estrellas"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ sur %2$lld étoiles"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ de %2$lld estrelas"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ de %2$lld estrelas"
          }
        }
      }
    },
    "request.errors.locale_unsupported": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Diese Sprache ist nicht verfügbar. Wählen Sie eine andere Sprache und versuchen Sie es erneut."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "This language is not available. Choose another language and try again."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Este idioma no está disponible. Elige otro idioma e inténtalo de nuevo."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Cette langue n’est pas disponible. Choisissez une autre langue et réessayez."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Este idioma não está disponível. Escolha outro idioma e tente novamente."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Este idioma não está disponível. Escolha outro idioma e tente novamente."
          }
        }
      }
    },
    "search.filters": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Filter"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Filters"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Filtros"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Filtres"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Filtros"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Filtros"
          }
        }
      }
    },
    "search.placeholder": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Suchen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Search"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Buscar"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Rechercher"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Buscar"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Buscar"
          }
        }
      }
    },
    "search.reset": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Zurücksetzen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Reset"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Restablecer"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Réinitialiser"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Limpar"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Limpar"
          }
        }
      }
    },
    "select.clear": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Auswahl aufheben"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Clear selection"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Borrar selección"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Effacer la sélection"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Limpar seleção"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Limpar seleção"
          }
        }
      }
    },
    "select.create": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "„%1$@“ erstellen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Create \\"%1$@\\""
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Crear \\"%1$@\\""
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Créer « %1$@ »"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Criar \\"%1$@\\""
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Criar \\"%1$@\\""
          }
        }
      }
    },
    "select.denied": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Kein Zugriff auf diese Optionen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "No access to these options"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Sin acceso a estas opciones"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Pas d’accès à ces options"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Sem acesso a estas opções"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Sem acesso a estas opções"
          }
        }
      }
    },
    "select.deniedDescription": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Bitten Sie die Person, die Ihr Konto verwaltet, um Zugriff."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Ask whoever manages your account for access."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Pide acceso a quien administra tu cuenta."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Demandez l’accès à la personne qui gère votre compte."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Peça acesso a quem administra a sua conta."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Peça acesso a quem administra a sua conta."
          }
        }
      }
    },
    "select.empty": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Keine Optionen gefunden"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "No options found"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No se encontraron opciones"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Aucune option trouvée"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Nenhuma opção encontrada"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Nenhuma opção encontrada"
          }
        }
      }
    },
    "select.emptyDescription": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Versuchen Sie eine andere Suche oder kommen Sie später wieder."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Try another search, or come back later."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Prueba otra búsqueda o vuelve más tarde."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Essayez une autre recherche ou revenez plus tard."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Tente outra busca ou volte mais tarde."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Tente outra busca ou volte mais tarde."
          }
        }
      }
    },
    "select.error": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Die Optionen konnten nicht geladen werden"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "The options could not be loaded"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No se pudieron cargar las opciones"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Impossible de charger les options"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Não foi possível carregar as opções"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Não foi possível carregar as opções"
          }
        }
      }
    },
    "select.errorDescription": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Prüfen Sie die Verbindung und versuchen Sie es erneut."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Check your connection and try again."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Revisa la conexión e inténtalo de nuevo."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Vérifiez la connexion et réessayez."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Confira a conexão e tente de novo."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Confira a conexão e tente de novo."
          }
        }
      }
    },
    "select.more": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "+%1$lld"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "+%1$lld"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "+%1$lld"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "+%1$lld"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "+%1$lld"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "+%1$lld"
          }
        }
      }
    },
    "slider.rangeEnd": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Maximum"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Maximum"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Máximo"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Maximum"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Máximo"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Máximo"
          }
        }
      }
    },
    "slider.rangeStart": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Minimum"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Minimum"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Mínimo"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Minimum"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Mínimo"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Mínimo"
          }
        }
      }
    },
    "social_auth.errors.unauthorized": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Die Anmeldung über diesen Anbieter hat nicht funktioniert. Versuchen Sie es erneut oder verwenden Sie Ihr Passwort."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Signing in with this provider did not work. Try again or use your password."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No se pudo iniciar sesión con este proveedor. Inténtalo de nuevo o usa tu contraseña."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "La connexion avec ce fournisseur n’a pas fonctionné. Réessayez ou utilisez votre mot de passe."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Não foi possível entrar com este provedor. Tente novamente ou use sua senha."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Não foi possível entrar com este provedor. Tente novamente ou use sua senha."
          }
        }
      }
    },
    "stat.decrease": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Gesunken"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Down"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Baja"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "En baisse"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Queda"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Queda"
          }
        }
      }
    },
    "stat.increase": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Gestiegen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Up"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Sube"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "En hausse"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Alta"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Alta"
          }
        }
      }
    },
    "stat.unchanged": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Unverändert"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Unchanged"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Sin cambios"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Stable"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Sem variação"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Sem variação"
          }
        }
      }
    },
    "stepper.finish": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Abschließen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Finish"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Finalizar"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Terminer"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Concluir"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Concluir"
          }
        }
      }
    },
    "stepper.next": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Weiter"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Next"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Siguiente"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Suivant"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Avançar"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Avançar"
          }
        }
      }
    },
    "stepper.previous": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Zurück"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Back"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Atrás"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Retour"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Voltar"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Voltar"
          }
        }
      }
    },
    "stepper.step": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Schritt %1$lld von %2$lld"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Step %1$lld of %2$lld"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Paso %1$lld de %2$lld"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Étape %1$lld sur %2$lld"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Etapa %1$lld de %2$lld"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Etapa %1$lld de %2$lld"
          }
        }
      }
    },
    "switch.off": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Aus"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Off"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Desactivado"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Désactivé"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Desligado"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Desligado"
          }
        }
      }
    },
    "switch.on": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "An"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "On"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Activado"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Activé"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Ligado"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Ligado"
          }
        }
      }
    },
    "table.selectAll": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Alle Zeilen auswählen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Select all rows"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Seleccionar todas las filas"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Sélectionner toutes les lignes"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Selecionar todas as linhas"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Selecionar todas as linhas"
          }
        }
      }
    },
    "tag.remove": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ entfernen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Remove %1$@"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Quitar %1$@"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Retirer %1$@"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Remover %1$@"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Remover %1$@"
          }
        }
      }
    },
    "timeInput.dial": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Auf der Uhr wählen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Pick on the clock"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Elegir en el reloj"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Choisir sur l’horloge"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Escolher no relógio"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Escolher no relógio"
          }
        }
      }
    },
    "timeInput.hours": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Stunden"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "hours"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "horas"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "heures"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "horas"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "horas"
          }
        }
      }
    },
    "timeInput.keyboard": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Uhrzeit eingeben"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Type the time"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Escribir la hora"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Saisir l’heure"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Digitar a hora"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Digitar a hora"
          }
        }
      }
    },
    "timeInput.minutes": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Minuten"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "minutes"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "minutos"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "minutes"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "minutos"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "minutos"
          }
        }
      }
    },
    "timeInput.range": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Zwischen %1$@ und %2$@"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Between %1$@ and %2$@"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Entre %1$@ y %2$@"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Entre %1$@ et %2$@"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Entre %1$@ e %2$@"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Entre %1$@ e %2$@"
          }
        }
      }
    },
    "timeline.current": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Läuft"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "In progress"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "En curso"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "En cours"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Em andamento"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Em andamento"
          }
        }
      }
    },
    "timeline.done": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Erledigt"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Done"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Hecho"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Terminé"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Concluído"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Concluído"
          }
        }
      }
    },
    "timeline.error": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Fehlgeschlagen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Failed"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Falló"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Échec"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Falhou"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Falhou"
          }
        }
      }
    },
    "timeline.pending": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Ausstehend"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Pending"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Pendiente"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "En attente"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Pendente"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Pendente"
          }
        }
      }
    },
    "transfer.previewRows": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "variations": {
            "plural": {
              "one": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Erste Zeile"
                }
              },
              "other": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Erste %1$lld Zeilen"
                }
              },
              "zero": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Keine Zeilen"
                }
              }
            }
          }
        },
        "en": {
          "variations": {
            "plural": {
              "one": {
                "stringUnit": {
                  "state": "translated",
                  "value": "First row"
                }
              },
              "other": {
                "stringUnit": {
                  "state": "translated",
                  "value": "First %1$lld rows"
                }
              },
              "zero": {
                "stringUnit": {
                  "state": "translated",
                  "value": "No rows"
                }
              }
            }
          }
        },
        "es": {
          "variations": {
            "plural": {
              "many": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Primeras %1$lld filas"
                }
              },
              "one": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Primera fila"
                }
              },
              "other": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Primeras %1$lld filas"
                }
              },
              "zero": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Ninguna fila"
                }
              }
            }
          }
        },
        "fr": {
          "variations": {
            "plural": {
              "many": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld premières lignes"
                }
              },
              "one": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Première ligne"
                }
              },
              "other": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld premières lignes"
                }
              },
              "zero": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Aucune ligne"
                }
              }
            }
          }
        },
        "pt": {
          "variations": {
            "plural": {
              "many": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Primeiras %1$lld linhas"
                }
              },
              "one": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Primeira linha"
                }
              },
              "other": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Primeiras %1$lld linhas"
                }
              },
              "zero": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Nenhuma linha"
                }
              }
            }
          }
        },
        "pt-BR": {
          "variations": {
            "plural": {
              "many": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Primeiras %1$lld linhas"
                }
              },
              "one": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Primeira linha"
                }
              },
              "other": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Primeiras %1$lld linhas"
                }
              },
              "zero": {
                "stringUnit": {
                  "state": "translated",
                  "value": "Nenhuma linha"
                }
              }
            }
          }
        }
      }
    },
    "transfer.previewWarnings": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "variations": {
            "plural": {
              "one": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld mit Warnung"
                }
              },
              "other": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld mit Warnungen"
                }
              }
            }
          }
        },
        "en": {
          "variations": {
            "plural": {
              "one": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld with a warning"
                }
              },
              "other": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld with warnings"
                }
              }
            }
          }
        },
        "es": {
          "variations": {
            "plural": {
              "many": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld con aviso"
                }
              },
              "one": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld con aviso"
                }
              },
              "other": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld con aviso"
                }
              }
            }
          }
        },
        "fr": {
          "variations": {
            "plural": {
              "many": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld avec des avertissements"
                }
              },
              "one": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld avec un avertissement"
                }
              },
              "other": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld avec des avertissements"
                }
              }
            }
          }
        },
        "pt": {
          "variations": {
            "plural": {
              "many": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld com aviso"
                }
              },
              "one": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld com aviso"
                }
              },
              "other": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld com aviso"
                }
              }
            }
          }
        },
        "pt-BR": {
          "variations": {
            "plural": {
              "many": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld com aviso"
                }
              },
              "one": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld com aviso"
                }
              },
              "other": {
                "stringUnit": {
                  "state": "translated",
                  "value": "%1$lld com aviso"
                }
              }
            }
          }
        }
      }
    },
    "transfer.rowError": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Konnte nicht verarbeitet werden (%1$@)"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Could not be processed (%1$@)"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No se pudo procesar (%1$@)"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Traitement impossible (%1$@)"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Não foi possível processar (%1$@)"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Não foi possível processar (%1$@)"
          }
        }
      }
    },
    "transfer.rowError.invalid": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Ungültig"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Not valid"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No válido"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Non valide"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Inválido"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Inválido"
          }
        }
      }
    },
    "transfer.rowError.invalid_date": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Ungültiges Datum"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Not a valid date"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Fecha no válida"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Date non valide"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Data inválida"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Data inválida"
          }
        }
      }
    },
    "transfer.rowError.invalid_datetime": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Ungültiges Datum mit Uhrzeit"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Not a valid date and time"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Fecha y hora no válidas"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Date et heure non valides"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Data e hora inválidas"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Data e hora inválidas"
          }
        }
      }
    },
    "transfer.rowError.invalid_email": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Ungültige E-Mail-Adresse"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Not a valid email"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Correo no válido"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Adresse e-mail non valide"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "E-mail inválido"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "E-mail inválido"
          }
        }
      }
    },
    "transfer.rowError.invalid_format": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Falsches Format"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Wrong format"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Formato incorrecto"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Format incorrect"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Formato errado"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Formato errado"
          }
        }
      }
    },
    "transfer.rowError.invalid_type": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Falscher Werttyp"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Wrong type of value"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Tipo de valor incorrecto"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Type de valeur incorrect"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Tipo de valor errado"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Tipo de valor errado"
          }
        }
      }
    },
    "transfer.rowError.invalid_url": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Ungültige URL"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Not a valid URL"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "URL no válida"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "URL non valide"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "URL inválida"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "URL inválida"
          }
        }
      }
    },
    "transfer.rowError.invalid_uuid": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Ungültige ID"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Not a valid ID"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "ID no válido"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "ID non valide"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "ID inválido"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "ID inválido"
          }
        }
      }
    },
    "transfer.rowError.invalid_value": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Keiner der zulässigen Werte"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Not one of the accepted values"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No es uno de los valores aceptados"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Ne fait pas partie des valeurs acceptées"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Não é um dos valores aceitos"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Não é um dos valores aceitos"
          }
        }
      }
    },
    "transfer.rowError.not_multiple_of": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Keine zulässige Schrittweite"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Not an allowed step"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No es un intervalo permitido"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Ce n’est pas un pas autorisé"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Não é um intervalo permitido"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Não é um intervalo permitido"
          }
        }
      }
    },
    "transfer.rowError.too_big": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Zu lang oder zu groß"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Too long or too large"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Demasiado largo o grande"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Trop long ou trop grand"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Longo ou grande demais"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Longo ou grande demais"
          }
        }
      }
    },
    "transfer.rowError.too_small": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Zu kurz oder zu klein"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Too short or too small"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Demasiado corto o pequeño"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Trop court ou trop petit"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Curto ou pequeno demais"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Curto ou pequeno demais"
          }
        }
      }
    },
    "unavailable.reason": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Das ist für Sie derzeit nicht verfügbar."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "This is not available to you right now."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Esto no está disponible para ti en este momento."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Cet élément ne vous est pas accessible pour le moment."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Isto não está disponível para você no momento."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Isto não está disponível para você no momento."
          }
        }
      }
    },
    "unavailable.title": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Nicht verfügbar"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Not available"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "No disponible"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Indisponible"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Indisponível"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Indisponível"
          }
        }
      }
    },
    "unsaved.cancel": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Weiter bearbeiten"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Keep editing"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Seguir editando"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Continuer la modification"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Seguir editando"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Seguir editando"
          }
        }
      }
    },
    "unsaved.confirm": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Ohne Speichern verlassen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Leave without saving"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Salir sin guardar"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Quitter sans enregistrer"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Sair sem salvar"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Sair sem salvar"
          }
        }
      }
    },
    "unsaved.description": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Sie haben ungespeicherte Änderungen. Wenn Sie die Seite jetzt verlassen, gehen sie verloren."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "You have unsaved changes. Leaving now will discard them."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Tienes cambios sin guardar. Si sales ahora, los perderás."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Vous avez des modifications non enregistrées. Si vous quittez maintenant, elles seront perdues."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Você tem alterações não salvas. Sair agora vai descartá-las."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Você tem alterações não salvas. Sair agora vai descartá-las."
          }
        }
      }
    },
    "unsaved.title": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Ohne Speichern verlassen?"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Leave without saving?"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "¿Salir sin guardar?"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Quitter sans enregistrer ?"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Sair sem salvar?"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Sair sem salvar?"
          }
        }
      }
    },
    "uploader.add": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Dateien hinzufügen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Add files"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Añadir archivos"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Ajouter des fichiers"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Adicionar arquivos"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Adicionar arquivos"
          }
        }
      }
    },
    "uploader.failed": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Upload fehlgeschlagen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Upload failed"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "La subida falló"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Échec de l’envoi"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "O envio falhou"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "O envio falhou"
          }
        }
      }
    },
    "uploader.remove": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$@ entfernen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Remove %1$@"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Quitar %1$@"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Retirer %1$@"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Remover %1$@"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Remover %1$@"
          }
        }
      }
    },
    "uploader.uploaded": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Hochgeladen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Uploaded"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Subido"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Envoyé"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Enviado"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Enviado"
          }
        }
      }
    },
    "validation.errors.invalid_payload": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Einige Angaben sind ungültig. Prüfen Sie sie und versuchen Sie es erneut."
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Some of the information is invalid. Check it and try again."
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Parte de la información no es válida. Revísala e inténtalo de nuevo."
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Certaines informations ne sont pas valides. Vérifiez-les et réessayez."
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Algumas informações são inválidas. Confira e tente novamente."
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Algumas informações são inválidas. Confira e tente novamente."
          }
        }
      }
    },
    "video.pause": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Pause"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Pause"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Pausar"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Pause"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Pausar"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Pausar"
          }
        }
      }
    },
    "video.play": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Abspielen"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Play"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Reproducir"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Lire"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Reproduzir"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Reproduzir"
          }
        }
      }
    },
    "video.soundOff": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Ton aus"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Sound off"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Sonido desactivado"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Son désactivé"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Som desligado"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Som desligado"
          }
        }
      }
    },
    "video.soundOn": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Ton an"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Sound on"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Sonido activado"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Son activé"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Som ligado"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Som ligado"
          }
        }
      }
    },
    "wizard.counter": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld/%2$lld"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld/%2$lld"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld/%2$lld"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld/%2$lld"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld/%2$lld"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "%1$lld/%2$lld"
          }
        }
      }
    },
    "wizard.step": {
      "extractionState": "manual",
      "localizations": {
        "de": {
          "stringUnit": {
            "state": "translated",
            "value": "Schritt %1$lld von %2$lld"
          }
        },
        "en": {
          "stringUnit": {
            "state": "translated",
            "value": "Step %1$lld of %2$lld"
          }
        },
        "es": {
          "stringUnit": {
            "state": "translated",
            "value": "Paso %1$lld de %2$lld"
          }
        },
        "fr": {
          "stringUnit": {
            "state": "translated",
            "value": "Étape %1$lld sur %2$lld"
          }
        },
        "pt": {
          "stringUnit": {
            "state": "translated",
            "value": "Passo %1$lld de %2$lld"
          }
        },
        "pt-BR": {
          "stringUnit": {
            "state": "translated",
            "value": "Passo %1$lld de %2$lld"
          }
        }
      }
    }
  },
  "version": "1.0"
}
`,h=`{
  "$comment": "The labels the native kit reads, by react-i18n path. A key with args is a function there (and in Swift and Kotlin); each arg is int or string, in the order the function takes them. A key with values (one string arg) also ships the words react-i18n gives each value, read back by the function first. A key with plural (its one int arg) is a counted text: react-i18n's function is read for each CLDR plural category of each language and ships as plural variations (String Catalog) and <plurals> (Android), with an exact-zero form when 0 reads apart from its category. The words come from react-i18n's component messages, or from extra-labels.<locale>.json for a key react-i18n does not have.",
  "loader.loading": {},
  "disabledReason.unavailable": {},
  "unavailable.title": {},
  "unavailable.reason": {},
  "notFound.title": {},
  "notFound.reason": {},
  "offline.title": {},
  "offline.description": {},
  "offline.updatedAt": { "args": { "time": "string" } },
  "protected.denied": {},
  "common.cancel": {},
  "common.copy": {},
  "common.copied": {},
  "common.retry": {},
  "common.close": {},
  "common.clear": {},
  "common.apply": {},
  "common.back": {},
  "common.ok": {},
  "common.optional": {},
  "common.progress": {},
  "common.copyValue": { "args": { "label": "string" } },
  "common.from": { "args": { "value": "string" } },
  "common.upTo": { "args": { "value": "string" } },
  "common.done": {},
  "confirm.typedLabel": { "args": { "value": "string" } },
  "confirm.typedBlocked": { "args": { "value": "string" } },
  "confirm.acknowledgeBlocked": {},
  "confirm.error": {},
  "confirm.otpBlocked": {},
  "confirm.otpLabel": {},
  "confirm.passwordBlocked": {},
  "confirm.passwordLabel": {},
  "confirm.passwordPlaceholder": {},
  "actionImpact.remainder": { "args": { "count": "int" } },
  "actionImpact.blockedTitle": {},
  "actionImpact.blockerFallback": {},
  "actionImpact.errorBlocked": {},
  "actionImpact.errorTitle": {},
  "actionImpact.impactedTitle": {},
  "actionImpact.irreversible": {},
  "actionImpact.kindCount": { "args": { "count": "int", "noun": "string" } },
  "actionImpact.pending": {},
  "bulkActions.clear": {},
  "bulkActions.more": {},
  "bulkActions.selected": { "args": { "count": "int" }, "plural": "count" },
  "bulkActions.deselectAll": {},
  "bulkActions.selectAll": {},
  "carousel.slide": { "args": { "index": "int", "total": "int" } },
  "carousel.next": {},
  "carousel.previous": {},
  "carousel.pause": {},
  "carousel.play": {},
  "checklist.done": {},
  "checklist.progress": { "args": { "done": "int", "total": "int" } },
  "checklist.showCompleted": { "args": { "count": "int" } },
  "checklist.hideCompleted": {},
  "indicator.count": { "args": { "count": "int" } },
  "indicator.overflow": { "args": { "max": "int" } },
  "indicator.dot": {},
  "notifications.empty": {},
  "notifications.emptyDescription": {},
  "notifications.today": {},
  "notifications.yesterday": {},
  "notifications.unread": {},
  "notifications.markAllRead": {},
  "notifications.markRead": {},
  "notifications.markUnread": {},
  "notifications.title": {},
  "notifications.trigger": { "args": { "unread": "int" }, "plural": "unread" },
  "passwordInput.show": {},
  "passwordInput.hide": {},
  "passwordInput.veryWeak": {},
  "passwordInput.weak": {},
  "passwordInput.medium": {},
  "passwordInput.strong": {},
  "passwordInput.veryStrong": {},
  "passwordInput.rules.minLength": { "args": { "count": "int" } },
  "passwordInput.rules.uppercase": {},
  "passwordInput.rules.lowercase": {},
  "passwordInput.rules.digit": {},
  "passwordInput.rules.special": {},
  "table.selectAll": {},
  "search.filters": {},
  "search.placeholder": {},
  "search.reset": {},
  "tag.remove": { "args": { "label": "string" } },
  "otpInput.label": {},
  "otpInput.resend": {},
  "otpInput.resendIn": { "args": { "time": "string" } },
  "input.counter": { "args": { "count": "int", "max": "int" } },
  "select.clear": {},
  "select.create": { "args": { "query": "string" } },
  "select.error": {},
  "select.more": { "args": { "count": "int" } },
  "select.empty": {},
  "select.emptyDescription": {},
  "select.errorDescription": {},
  "select.denied": {},
  "select.deniedDescription": {},
  "colorPicker.custom": {},
  "colorPicker.hue": {},
  "colorPicker.saturation": {},
  "colorPicker.brightness": {},
  "colorPicker.transparent": {},
  "collapsible.expanded": {},
  "collapsible.collapsed": {},
  "phoneInput.selectedCountry": { "args": { "country": "string" } },
  "phoneInput.choose": {},
  "phoneText.call": {},
  "phoneText.whatsapp": {},
  "switch.on": {},
  "switch.off": {},
  "checkbox.checked": {},
  "checkbox.unchecked": {},
  "checkbox.mixed": {},
  "stepper.step": { "args": { "index": "int", "total": "int" } },
  "stepper.previous": {},
  "stepper.next": {},
  "stepper.finish": {},
  "rating.value": { "args": { "value": "string", "max": "int" } },
  "wizard.step": { "args": { "index": "int", "total": "int" } },
  "wizard.counter": { "args": { "index": "int", "total": "int" } },
  "slider.rangeStart": {},
  "slider.rangeEnd": {},
  "calendar.marked": {},
  "calendar.previousMonth": {},
  "calendar.nextMonth": {},
  "dateText.today": {},
  "dateText.yesterday": {},
  "dateText.tomorrow": {},
  "dateInput.clear": {},
  "dateInput.open": {},
  "dateRangeInput.range": { "args": { "from": "string", "to": "string" } },
  "timeInput.hours": {},
  "timeInput.minutes": {},
  "timeInput.range": { "args": { "from": "string", "to": "string" } },
  "video.play": {},
  "video.pause": {},
  "video.soundOn": {},
  "video.soundOff": {},
  "timeline.done": {},
  "timeline.current": {},
  "timeline.pending": {},
  "timeline.error": {},
  "filePicker.library": {},
  "filePicker.takePhoto": {},
  "filePicker.recordVideo": {},
  "filePicker.files": {},
  "uploader.add": {},
  "uploader.remove": { "args": { "name": "string" } },
  "uploader.uploaded": {},
  "uploader.failed": {},
  "list.empty": {},
  "list.emptyDescription": {},
  "list.error": {},
  "list.errorDescription": {},
  "list.loadMore": {},
  "stat.increase": {},
  "stat.decrease": {},
  "stat.unchanged": {},
  "errorText.unexpected": {},
  "errorText.unprocessableEntity": {},
  "unsaved.cancel": {},
  "unsaved.confirm": {},
  "unsaved.description": {},
  "unsaved.title": {},
  "field.required": {},
  "numberInput.decrease": {},
  "numberInput.increase": {},
  "qrScanner.starting": {},
  "qrScanner.scanning": {},
  "qrScanner.paused": {},
  "qrScanner.torch": {},
  "qrScanner.manualEntry": {},
  "qrScanner.submit": {},
  "mapView.loading": {},
  "mapView.error": {},
  "mapView.zoomIn": {},
  "mapView.zoomOut": {},
  "mapView.toggleAttribution": {},
  "camera.denied": {},
  "camera.openSettings": {},
  "camera.unavailable": {},
  "camera.failed": {},
  "deviceAccess.allow": {},
  "deviceAccess.notNow": {},
  "deviceAccess.openSettings": {},
  "deviceAccess.unavailable": {},
  "deviceAccess.granted": {},
  "deviceAccess.camera.title": {},
  "deviceAccess.camera.description": {},
  "deviceAccess.camera.blocked": {},
  "deviceAccess.location.title": {},
  "deviceAccess.location.description": {},
  "deviceAccess.location.blocked": {},
  "deviceAccess.notifications.title": {},
  "deviceAccess.notifications.description": {},
  "deviceAccess.notifications.blocked": {},
  "notificationSettings.permission": {},
  "notificationSettings.on": {},
  "notificationSettings.off": {},
  "notificationSettings.quiet": {},
  "notificationSettings.notAsked": {},
  "notificationSettings.enable": {},
  "notificationSettings.manage": {},
  "notificationSettings.channels": {},
  "notificationSettings.channelOn": {},
  "notificationSettings.channelOff": {},
  "barcodeScanner.read": { "args": { "value": "string" } },
  "cameraCapture.shutter": {},
  "cameraCapture.retake": {},
  "cameraCapture.use": {},
  "cameraCapture.flip": {},
  "cameraCapture.flash": {},
  "cameraCapture.flashAuto": {},
  "cameraCapture.flashOn": {},
  "cameraCapture.flashOff": {},
  "cameraCapture.guideDocument": {},
  "cameraCapture.guideFace": {},
  "cameraCapture.captured": {},
  "cameraCapture.count": { "args": { "count": "int", "max": "int" } },
  "cameraCapture.removePhoto": { "args": { "index": "int" } },
  "mapView.myLocation": {},
  "chip.valueFormat": { "args": { "label": "string", "value": "string" } },
  "timeInput.keyboard": {},
  "timeInput.dial": {},
  "currencyInput.toggleSign": {},
  "transfer.rowError": {
    "args": { "code": "string" },
    "values": ["too_small", "too_big", "invalid_type", "invalid_value", "invalid_format", "invalid_email", "invalid_url", "invalid_uuid", "invalid_date", "invalid_datetime", "not_multiple_of", "invalid"]
  },
  "transfer.previewRows": { "args": { "rows": "int" }, "plural": "rows" },
  "transfer.previewWarnings": { "args": { "rows": "int" }, "plural": "rows" },
  "molda.enums.unknown": {},
  "chat.newMessages": {},
  "chat.placeholder": {},
  "chat.send": {},
  "chat.sending": {},
  "chat.sent": {},
  "chat.failed": {},
  "chat.read": {},
  "chat.you": {},
  "chat.typingOne": { "args": { "name": "string" } },
  "chat.typingTwo": { "args": { "first": "string", "second": "string" } },
  "chat.typingSeveral": { "args": { "name": "string", "others": "int" } },
  "connection.reconnecting": {},
  "connection.queued": {}
}
`,d=[{label:"en",tag:"en",word:"en"},{label:"pt-br",tag:"pt-BR",word:"ptBr"},{label:"es",tag:"es",word:"es"},{label:"fr",tag:"fr",word:"fr"},{label:"de",tag:"de",word:"de"}],u=Object.entries(JSON.parse(h)).filter(([n])=>!n.startsWith("$")),i=u.map(([n,t])=>({args:Object.entries(t.args??{}).map(([a,e])=>({name:a,type:e})),key:n,plural:t.plural})),c=new Set(u.flatMap(([n,t])=>(t.values??[]).map(a=>`${n}.${a}`))),r=JSON.parse(f);function g(n,t=""){return Object.entries(n).flatMap(([a,e])=>{const s=t?`${t}.${a}`:a;return typeof e=="string"?[s]:g(e,s)})}const S=new Set(g(JSON.parse(m)));function z(n,t){return t.length===0?n:n.replace(/%(\d+)\$(lld|@)/g,(a,e)=>`{${t[Number(e)-1]?.name}}`).replaceAll("%%","%")}function x(n,t){return r.strings[n]?.localizations?.[t]}function l(n,t){const a=x(n,t);return a?"stringUnit"in a?{other:a.stringUnit.value}:Object.fromEntries(Object.entries(a.variations.plural).map(([e,s])=>[e,s?.stringUnit.value??""])):{}}function v(n,t=[]){const a=e=>z(l(n,e).other??"",t);return{de:a("de"),en:a("en"),es:a("es"),fr:a("fr"),ptBr:a("pt-BR")}}const U=i.map(n=>({...n,...v(n.key,n.args),source:S.has(n.key)?"extra":"react-i18n"})),$=Object.keys(r.strings).filter(n=>!i.some(t=>t.key===n)&&!c.has(n)).sort().map(n=>({key:n,...v(n)})),R=i.filter(n=>!!n.plural).map(n=>({arg:n.plural,forms:Object.fromEntries(d.map(({tag:t})=>[t,l(n.key,t)])),key:n.key})),b=[...new Set(U.map(n=>n.key.split(".")[0]))],B=U.filter(n=>n.source==="extra").length,w=c.size,A=d.map(({label:n,tag:t})=>{const a=Object.keys(r.strings);return{complete:a.filter(s=>{const o=Object.values(l(s,t));return o.length>0&&o.every(p=>p.trim()!=="")}).length,counted:R.filter(s=>Object.keys(s.forms[t]).length>0).length,entries:a.length,label:n,tag:t}});export{b as a,$ as b,d as c,B as d,A as e,w as f,R as g,U as n};
