import { useFocusEffect } from "@react-navigation/native";
import { useQuery } from "@tanstack/react-query";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Newspaper,
  MoreVertical,
  Search,
} from "lucide-react-native";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  AccessibilityInfo,
  FlatList,
  Image,
  LayoutChangeEvent,
  Linking,
  Modal,
  Pressable,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import DraggableFlatList from "react-native-draggable-flatlist";
import { useTabBar } from "../context/TabBarContext";
import { NEWSLETTER_SUBSCRIBE_URL, SOCIAL_LINKS } from "../data/socialLinks";
import { useTour } from "../context/TourContext";
import EditOptionsModal from "../global_components/EditOptionsModal";
import ListSelection from "../global_components/ListSelection";
import LoadingSpinner from "../global_components/LoadingSpinner";
import NewListNameModal from "../global_components/NewListNameModal";
import OptionsModal from "../global_components/OptionsModal";
import SearchModal from "../global_components/SearchModal";
import { styles as componentStyles } from "../global_styles/styles";
import { billsService } from "../services/bills";
import { abbrevBillType } from "../utils/billTypeAbbr";
import { getBillIcon } from "../utils/billIcons";
import { getDb } from "../utils/database";
import { LIST_UPDATED, listEvents } from "../utils/listEvents";
import { notificationPreferences } from "../utils/notificationPreferences";
import { ListItem, storage } from "../utils/storage";
import { syncPreferencesToBackend } from "../utils/syncPreferences";
import { syncListItemsFromBills } from "../utils/syncListItems";
import { educationTopics } from "../education_tab/content";
import FitText from "../global_components/FitText";
import { roleOptionsFromText } from "../utils/officialTitle";
import { billTitleLines } from "../utils/billTitleLines";
type Item = ListItem;

export default function HomeScreen() {
  const [contentHeight, setContentHeight] = useState(0);
  const flatListRef = useRef<View>(null);
  const listDropdownRef = useRef<View>(null);
  const { isActive, currentStep, setTargetLayout, markAppReady } = useTour();
  // console.log("HomeScreen render:", Date.now());
  const router = useRouter();

  // Normal mode state
  // const [items, setItems] = useState<Item[]>(INITIAL_ITEMS);

  const saveItems = async (newItems: ListItem[]) => {
    const lists = await storage.getLists();
    const listIndex = lists.findIndex((l) => l.name === selectedList);

    if (listIndex >= 0) {
      lists[listIndex].items = newItems;
      await storage.saveLists(lists);
    }
  };

  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchInstantOpen, setSearchInstantOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchNavigatedAwayRef = useRef(false);
  const [showOptionsModal, setShowOptionsModal] = useState(false);
  const [selectedNotifications, setSelectedNotifications] = useState("My List");
  const [showListSelection, setShowListSelection] = useState(false);
  const [selectedList, setSelectedList] = useState("My List");

  // Edit mode state
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [showRemoveModal, setShowRemoveModal] = useState(false);
  const [showEditOptions, setShowEditOptions] = useState(false);
  const [pendingEditAction, setPendingEditAction] = useState<
    "copy" | "move" | null
  >(null);

  const [items, setItems] = useState<ListItem[]>([]);
  const [newItemIds, setNewItemIds] = useState<Set<string>>(new Set());

  // Normalise list items into the shape SearchModal expects:
  // bills get billType/number parsed from id; officials get bioguideId aliased from id.
  const searchItems = useMemo(
    () =>
      items.map((item) => {
        if (item.type === "bill") {
          const match = item.id.match(/^([a-z]+)(\d+)$/i);
          return {
            ...item,
            billType: match ? match[1].toUpperCase() : item.id,
            number: match ? match[2] : "",
          };
        }
        return { ...item, bioguideId: item.id };
      }),
    [items],
  );

  const allSelected = items.length > 0 && selectedIds.size === items.length;

  const [showNewListModal, setShowNewListModal] = useState(false);
  const [newListName, setNewListName] = useState("");
  const [newListContext, setNewListContext] = useState<"main" | "search">(
    "main",
  );
  const [pendingItemForNewList, setPendingItemForNewList] = useState<any>(null);
  const [showNewListProgressModal, setShowNewListProgressModal] =
    useState(false);
  const [showActionToast, setShowActionToast] = useState(false);
  const [actionToastMessage, setActionToastMessage] = useState("");
  const [newListProgress, setNewListProgress] = useState(0);
  // const [selectedListId, setSelectedListId] = useState<string | null>(null);
  const [createdListName, setCreatedListName] = useState("");

  const [hasMoved, setHasMoved] = useState(false);
  const [originalOrder, setOriginalOrder] = useState<ListItem[]>([]);

  const [lists, setLists] = useState<Array<{ id: string; name: string }>>([]);
  // const [currentList, setCurrentList] = useState<UserList | null>(null);

  const [currentListId, setCurrentListId] = useState<string>("");
  const [notifVersion, setNotifVersion] = useState(0);

  const [suggestedBillsDismissed, setSuggestedBillsDismissed] = useState(false);

  // In the loadItems function, track which list is loaded:
  const [isLoading, setIsLoading] = useState(true);

  const loadItems = async () => {
    // console.log("=== loadItems called ===");
    setIsLoading(true); // Start loading

    const lists = await storage.getLists();
    const currentList = lists.find((l) => l.name === selectedList) || lists[0];

    if (currentList) {
      // console.log(
      //   "Full items data:",
      //   JSON.stringify(currentList.items, null, 2),
      // );

      setCurrentListId(currentList.id);
      setItems(currentList.items);
    }

    setIsLoading(false); // Done loading
  };

  // Create a refresh function:
  const refreshLists = async () => {
    const allLists = await storage.getLists();
    setLists(allLists.map((l) => ({ id: l.id, name: l.name })));

    // If current list was deleted, switch to first available list
    const listExists = allLists.some((l) => l.id === currentListId);
    if (!listExists && allLists.length > 0) {
      setSelectedList(allLists[0].name);
      setCurrentListId(allLists[0].id);
    }

    await loadItems();
  };

  const enterEditMode = (triggerId: string) => {
    setIsEditMode(true);
    setSelectedIds(new Set());
    setOriginalOrder([...items]); // Save current order
    setHasMoved(false);
  };

  const exitEditMode = (shouldSave = false) => {
    if (!shouldSave && hasMoved) {
      setItems(originalOrder); // Restore original order on cancel
    }
    setIsEditMode(false);
    setSelectedIds(new Set());
    setHasMoved(false);
    setOriginalOrder([]);
  };

  const showToast = (message: string) => {
    setActionToastMessage(message);
    setShowActionToast(true);
    setTimeout(() => setShowActionToast(false), 1500);
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(items.map((i) => i.id)));
    }
  };

  const handleRemoveConfirm = async () => {
    const removedItems = items.filter((item) => selectedIds.has(item.id));
    const newItems = items.filter((item) => !selectedIds.has(item.id));
    setItems(newItems);
    await saveItems(newItems);

    // Disable notifications for items no longer in any list
    const allLists = await storage.getLists();
    for (const item of removedItems) {
      const prefId =
        item.type === "bill" ? `bill_${item.id}` : `official_${item.id}`;
      const stillInAnyList = allLists.some((l) =>
        l.items.some((i) => i.id === item.id),
      );
      if (!stillInAnyList) {
        notificationPreferences.disable(prefId);
      }
    }
    syncPreferencesToBackend();

    setShowRemoveModal(false);
    exitEditMode();
    showToast(
      `Removed ${selectedIds.size} item${selectedIds.size > 1 ? "s" : ""}`,
    );
  };

  const handleEditConfirm = async (
    action: "copy" | "move",
    listIds: string[],
  ) => {
    const selectedItems = items.filter((item) => selectedIds.has(item.id));
    const allLists = await storage.getLists();

    for (const listId of listIds) {
      const targetList = allLists.find((l) => l.id === listId);
      if (!targetList) continue;

      // Add items that aren't already in the target list
      for (const item of selectedItems) {
        const alreadyExists = targetList.items.some((i) => i.id === item.id);
        if (!alreadyExists) {
          targetList.items.push(item);
        }
      }
    }

    // If moving, remove from current list
    if (action === "move") {
      const currentList = allLists.find((l) => l.id === currentListId);
      if (currentList) {
        currentList.items = currentList.items.filter(
          (item) => !selectedIds.has(item.id),
        );
      }
      setItems((prev) => prev.filter((item) => !selectedIds.has(item.id)));
    }

    await storage.saveLists(allLists);
    setShowEditOptions(false);
    exitEditMode();

    const targetNames = listIds
      .map((id) => lists.find((l) => l.id === id)?.name)
      .filter(Boolean)
      .join(", ");
    showToast(
      action === "move"
        ? `Moved to ${targetNames}`
        : `Copied to ${targetNames}`,
    );
  };

  const handleNewListCreate = async () => {
    if (newListName.trim()) {
      const trimmedName = newListName.trim(); // capture before clearing
      const allLists = await storage.getLists();

      let itemsForNewList: ListItem[] = [];
      if (Array.isArray(pendingItemForNewList)) {
        // Edit mode: multiple selected items
        itemsForNewList = pendingItemForNewList;
      } else if (pendingItemForNewList) {
        // Single item from search modal or detail screen
        itemsForNewList = [pendingItemForNewList];
      }

      const newList = {
        id: Date.now().toString(),
        name: newListName.trim(),
        items: itemsForNewList,
      };

      allLists.push(newList);
      await storage.saveLists(allLists);

      // If move, remove from current list
      if (newListContext === "main" && pendingEditAction === "move") {
        const movedIds = new Set(itemsForNewList.map((i) => i.id));
        const updatedLists = await storage.getLists();
        const currentList = updatedLists.find((l) => l.id === currentListId);
        if (currentList) {
          currentList.items = currentList.items.filter(
            (item) => !movedIds.has(item.id),
          );
          await storage.saveLists(updatedLists);
          setItems((prev) => prev.filter((item) => !movedIds.has(item.id)));
        }
        exitEditMode();
      }

      setCreatedListName(trimmedName);
      setLists(allLists.map((l) => ({ id: l.id, name: l.name })));
      setNewListName("");
      setShowNewListModal(false);
      setPendingItemForNewList(null);
      setPendingEditAction(null);
      if (itemsForNewList.length > 0) {
        setShowNewListProgressModal(true);
        setTimeout(() => showToast(`Added to ${trimmedName}`), 1000);
      } else {
        showToast(`Created ${trimmedName}`);
      }
    }
  };

  const { setTabBarHidden } = useTabBar();

  const safeFormatDate = (dateStr?: string | null): string => {
    if (!dateStr) return "";
    const [y, m, d] = dateStr.split("-").map(Number);
    if (!y || !m || !d) return "";
    return new Date(y, m - 1, d).toLocaleDateString("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "numeric",
    });
  };

  const [voterCardDismissed, setVoterCardDismissed] = useState(false);

  useEffect(() => {
    refreshLists();
  }, []);

  useEffect(() => {
    setTabBarHidden(isEditMode);
  }, [isEditMode]);

  // useEffect(() => {
  //   const debugStorage = async () => {
  //     const lists = await storage.getLists();
  //   };
  //   debugStorage();
  // }, []);

  useEffect(() => {
    if (!showNewListProgressModal) return;

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 5;
      setNewListProgress(currentProgress);

      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setShowNewListProgressModal(false);
          setNewListProgress(0);
        }, 300);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [showNewListProgressModal]);

  useEffect(() => {
    const reload = () => {
      const beforeIds = new Set(items.map((i) => i.id));
      refreshLists().then(async () => {
        const allLists = await storage.getLists();
        const currentList =
          allLists.find((l) => l.name === selectedList) || allLists[0];
        if (currentList) {
          const added = currentList.items
            .filter((i) => !beforeIds.has(i.id))
            .map((i) => i.id);
          if (added.length > 0) {
            setNewItemIds((prev) => new Set([...prev, ...added]));
            setTimeout(() => setNewItemIds(new Set()), 10000);
          }
        }
      });
    };
    listEvents.on(LIST_UPDATED, reload);
    return () => {
      listEvents.off(LIST_UPDATED, reload);
    };
  }, [selectedList, items]);

  useEffect(() => {
    if (isActive && currentStep === 0) {
      setTimeout(() => {
        listDropdownRef.current?.measureInWindow((x, y, width, height) => {
          if (width > 0) setTargetLayout({ x, y, width, height });
        });
      }, 300);
    }
    if (isActive && currentStep === 1) {
      setTimeout(() => {
        flatListRef.current?.measureInWindow((px, py, pw, ph) => {
          if (pw > 0)
            setTargetLayout({
              x: px,
              y: py,
              width: pw,
              height: Math.min(contentHeight, ph),
            });
        });
      }, 300);
    }
  }, [isActive, currentStep]);

  useEffect(() => {
    const db = getDb();
    const row = db.getFirstSync<{ value: string }>(
      `SELECT value FROM meta WHERE key = 'suggested_bills_dismissed'`,
    );
    if (row?.value === "true") setSuggestedBillsDismissed(true);
  }, []);

  useEffect(() => {
    if (!isLoading && items !== undefined) {
      markAppReady();
    }
  }, [isLoading]);

  useFocusEffect(
    React.useCallback(() => {
      // console.log("HomeScreen focused:", Date.now());
      const loadAllLists = async () => {
        syncListItemsFromBills();
        const db = getDb();
        const row = db.getFirstSync<{ value: string }>(
          `SELECT value FROM meta WHERE key = 'voter_card_dismissed'`,
        );
        setVoterCardDismissed(row?.value === "true");
        const suggestedRow = db.getFirstSync<{ value: string }>(
          `SELECT value FROM meta WHERE key = 'suggested_bills_dismissed'`,
        );
        setSuggestedBillsDismissed(suggestedRow?.value === "true");
        const allLists = await storage.getLists();
        setLists(allLists.map((l) => ({ id: l.id, name: l.name })));
        const currentList =
          allLists.find((l) => l.name === selectedList) || allLists[0];
        if (currentList) {
          setCurrentListId(currentList.id);
          setItems((prev) => {
            const newItems = currentList.items;
            if (
              prev.length === newItems.length &&
              prev.every((item, i) => item.id === newItems[i].id)
            ) {
              return prev;
            }
            return newItems;
          });
        }
        setIsLoading(false);
      };
      loadAllLists();

      return () => {
        setNewItemIds(new Set());
      };
    }, [selectedList]),
  );

  useFocusEffect(
    React.useCallback(() => {
      if (searchNavigatedAwayRef.current && searchQuery) {
        searchNavigatedAwayRef.current = false;
        setSearchInstantOpen(true);
        setShowSearchModal(true);
      }
    }, [searchQuery]),
  );

  const { data: featuredData } = useQuery({
    queryKey: ["featuredBills"],
    queryFn: () => billsService.getFeatured(),
    staleTime: 1000 * 60 * 60, // cache for 1 hour
  });

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <LoadingSpinner />
      </View>
    );
  }

  return (
    <View style={componentStyles.container}>
      {/* Header */}
      <View style={componentStyles.headerBar}>
        {isEditMode ? (
          // Edit mode header
          <>
            <View style={componentStyles.headerLeft}>
              {/* Select All circle */}
              <Pressable
                onPress={toggleSelectAll}
                style={({ pressed }) => ({
                  marginRight: 12,
                  transform: [{ scale: pressed ? 0.96 : 1 }],
                })}
              >
                <View
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 16,
                    borderWidth: 2,
                    borderColor: allSelected ? "#008CFF" : "#bfbfbf",
                    backgroundColor: allSelected ? "#008CFF" : "transparent",
                    justifyContent: "center",
                    alignItems: "center",
                    marginBottom: 12,
                  }}
                >
                  {allSelected && <Check size={18} color="white" />}
                </View>
                <Text
                  style={{
                    fontSize: 11,
                    color: "#535353",
                    textAlign: "center",
                    marginTop: -10,
                  }}
                >
                  All
                </Text>
              </Pressable>

              <Text style={[componentStyles.header, { marginBottom: 16 }]}>
                {selectedIds.size} selected
              </Text>
            </View>

            <View style={componentStyles.headerRight}>
              <Pressable
                onPress={() => setShowEditOptions(true)}
                style={({ pressed }) => ({
                  transform: [{ scale: pressed ? 0.75 : 1 }],
                })}
              >
                <MoreVertical size={24} color="#535353" />
              </Pressable>
            </View>
          </>
        ) : (
          // Normal header
          <>
            <View style={componentStyles.headerLeft}>
              <Pressable
                onPress={() => setShowListSelection(!showListSelection)}
                style={({ pressed }) => ({
                  transform: [{ scale: pressed ? 0.96 : 1 }],
                })}
              >
                <View
                  ref={listDropdownRef}
                  collapsable={false}
                  style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
                  onLayout={() => {
                    if (isActive && currentStep === 0) {
                      setTimeout(() => {
                        listDropdownRef.current?.measureInWindow(
                          (x, y, width, height) => {
                            setTargetLayout({ x, y, width, height });
                          },
                        );
                      }, 100);
                    }
                  }}
                >
                  <Text
                    style={[componentStyles.header, { alignItems: "center" }]}
                  >
                    {selectedList}
                  </Text>
                  {showListSelection ? (
                    <ChevronUp
                      size={24}
                      color="#535353"
                      style={{ marginBottom: 12 }}
                    />
                  ) : (
                    <ChevronDown
                      size={24}
                      color="#535353"
                      style={{ marginBottom: 12 }}
                    />
                  )}
                </View>
              </Pressable>
            </View>
            <View style={componentStyles.headerRight}>
              <Pressable
                onPress={() => setShowSearchModal(true)}
                style={({ pressed }) => ({
                  transform: [{ scale: pressed ? 0.75 : 1 }],
                })}
              >
                <Search size={24} color="#535353" />
              </Pressable>
              <Pressable
                onPress={() => setShowOptionsModal(true)}
                style={({ pressed }) => ({
                  transform: [{ scale: pressed ? 0.75 : 1 }],
                })}
              >
                <MoreVertical size={24} color="#535353" />
              </Pressable>
            </View>
          </>
        )}
      </View>

      {/* List Content */}
      {items.length === 0 ? (
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
        >
          <HomeCarousel
            showArticles={!voterCardDismissed}
            featured={suggestedBillsDismissed ? undefined : featuredData}
          />
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
              paddingHorizontal: 32,
              paddingVertical: 32,
              gap: 8,
              minHeight: 180,
            }}
          >
            <Text style={{ fontSize: 32, marginBottom: 16 }}>📋</Text>
            <Text
              style={{
                fontSize: 17,
                fontWeight: "600",
                color: "#1a1a1a",
                marginBottom: 8,
                textAlign: "center",
              }}
            >
              Your list is empty
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: "#7B7C81",
                textAlign: "center",
                lineHeight: 20,
              }}
            >
              Add from the Officials and Legislation tabs to start tracking what
              matters to you.
            </Text>
          </View>
        </ScrollView>
      ) : isEditMode ? (
        <DraggableFlatList
          data={items}
          onDragBegin={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          }}
          onDragEnd={({ data }) => {
            setItems(data);
            setHasMoved(true);
          }}
          keyExtractor={(item, index) => item.id || index.toString()}
          contentContainerStyle={[
            componentStyles.listContent,
            { paddingBottom: 220 },
          ]}
          activationDistance={10}
          autoscrollThreshold={80}
          autoscrollSpeed={100}
          renderItem={({ item, drag }) => (
            <Card
              item={item}
              isEditMode={isEditMode}
              isSelected={selectedIds.has(item.id)}
              isNew={newItemIds.has(item.id)}
              onLongPress={drag}
              onPress={() => toggleSelect(item.id)}
            />
          )}
          directionalLockEnabled={true}
        />
      ) : (
        <View
          ref={flatListRef}
          collapsable={false}
          style={{ flex: 1 }}
          onLayout={() => {
            if (isActive && currentStep === 1) {
              setTimeout(() => {
                flatListRef.current?.measureInWindow((x, y, width, height) => {
                  setTargetLayout({ x, y, width, height });
                });
              }, 100);
            }
          }}
        >
          <FlatList
            data={items}
            keyExtractor={(item, index) => item.id || index.toString()}
            contentContainerStyle={componentStyles.listContent}
            ListHeaderComponent={
              <HomeCarousel
                showArticles={!voterCardDismissed && !isEditMode}
                featured={suggestedBillsDismissed ? undefined : featuredData}
              />
            }
            renderItem={({ item }) => (
              <Card
                item={item}
                isEditMode={isEditMode}
                isSelected={selectedIds.has(item.id)}
                isNew={newItemIds.has(item.id)}
                onLongPress={() => enterEditMode(item.id)}
                onPress={() => toggleSelect(item.id)}
              />
            )}
            directionalLockEnabled={true}
          />
        </View>
      )}

      {/* Bottom Cancel / Remove bar (edit mode only) */}
      {isEditMode && (
        <View
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 999,
            flexDirection: "row",
            borderTopWidth: 1,
            borderTopColor: "#e0e0e0",
            backgroundColor: "#fafafa",
            paddingTop: 12,
            paddingBottom: 48,
          }}
        >
          {/* Cancel */}
          <Pressable
            style={({ pressed }) => ({
              flex: 1,
              paddingVertical: 16,
              alignItems: "center",
              transform: [{ scale: pressed ? 0.96 : 1 }],
            })}
            onPress={() => exitEditMode(false)} // Don't save
          >
            <Text style={{ fontSize: 16, color: "#535353" }}>Cancel</Text>
          </Pressable>

          <View
            style={{ width: 1, backgroundColor: "#e0e0e0", marginVertical: 12 }}
          />

          {/* Save */}
          <Pressable
            style={({ pressed }) => ({
              flex: 1,
              paddingVertical: 16,
              alignItems: "center",
              transform: [{ scale: pressed ? 0.96 : 1 }],
            })}
            onPress={async () => {
              if (hasMoved) {
                await saveItems(items);
                exitEditMode(true);
              }
            }}
          >
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: hasMoved ? "#008CFF" : "#bfbfbf",
              }}
            >
              Save
            </Text>
          </Pressable>

          <View
            style={{ width: 1, backgroundColor: "#e0e0e0", marginVertical: 12 }}
          />

          {/* Remove */}
          <Pressable
            style={({ pressed }) => ({
              flex: 1,
              paddingVertical: 16,
              alignItems: "center",
              transform: [{ scale: pressed ? 0.96 : 1 }],
            })}
            onPress={() => selectedIds.size > 0 && setShowRemoveModal(true)}
          >
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: selectedIds.size > 0 ? "#FF3B30" : "#bfbfbf",
              }}
            >
              Remove
            </Text>
          </Pressable>
        </View>
      )}

      {/* Remove Confirmation Modal */}
      <Modal
        visible={showRemoveModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowRemoveModal(false)}
        statusBarTranslucent
      >
        <Pressable
          style={[componentStyles.modalOverlay, { justifyContent: "center" }]}
          onPress={() => setShowRemoveModal(false)}
        >
          <Pressable
            onPress={() => {}}
            style={{
              backgroundColor: "#fafafa",
              marginHorizontal: 16,
              borderRadius: 12,
              paddingTop: 24,
              paddingHorizontal: 24,
              shadowColor: "#1a1a1a",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.12,
              shadowRadius: 12,
              elevation: 8,
            }}
          >
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: "#1a1a1a",
                marginBottom: 8,
              }}
            >
              Remove
            </Text>
            <Text style={{ fontSize: 14, color: "#7B7C81", marginBottom: 4 }}>
              {selectedIds.size === 1
                ? "This item will be removed from your list."
                : `${selectedIds.size} items will be removed from your list.`}
            </Text>

            <View style={{ flexDirection: "row", marginVertical: 12 }}>
              <Pressable
                style={({ pressed }) => ({
                  flex: 1,
                  paddingVertical: 14,
                  alignItems: "center",
                  transform: [{ scale: pressed ? 0.96 : 1 }],
                  // opacity: pressed ? 0.7 : 1,
                })}
                onPress={() => setShowRemoveModal(false)}
              >
                <Text style={{ fontSize: 16, color: "#535353" }}>Cancel</Text>
              </Pressable>

              <View
                style={{
                  width: 1,
                  backgroundColor: "#e0e0e0",
                  marginVertical: 12,
                }}
              />

              <Pressable
                style={({ pressed }) => ({
                  flex: 1,
                  paddingVertical: 14,
                  alignItems: "center",
                  transform: [{ scale: pressed ? 0.96 : 1 }],
                  // opacity: pressed ? 0.7 : 1,
                })}
                onPress={handleRemoveConfirm}
              >
                <Text
                  style={{ fontSize: 16, fontWeight: "600", color: "#FF3B30" }}
                >
                  Remove
                </Text>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      {/* Search Modal */}
      <SearchModal
        isVisible={showSearchModal}
        skipEntryAnimation={searchInstantOpen}
        onClose={() => {
          setSearchInstantOpen(false);
          setShowSearchModal(false);
        }}
        onNavigatingAway={() => {
          searchNavigatedAwayRef.current = true;
          setShowSearchModal(false);
        }}
        onSearch={setSearchQuery}
        searchContext={selectedList}
        items={searchItems}
        onItemPress={(item) => {
          if (item.type === "official") {
            router.navigate(`/official/${item.id}`);
          } else {
            router.navigate(`/bill/${item.id}`);
          }
        }}
        onNewListPress={(item) => {
          setPendingItemForNewList(item); // store it
          setNewListContext("search");
          setShowSearchModal(false);
          setTimeout(() => setShowNewListModal(true), 300);
        }}
      />

      {/* Options Modal */}
      <OptionsModal
        showOptionsModal={showOptionsModal}
        setShowOptionsModal={setShowOptionsModal}
        selectedNotifications={selectedNotifications}
        setSelectedNotifications={setSelectedNotifications}
        selectedListId={currentListId}
        refreshLists={refreshLists}
        setSelectedList={setSelectedList}
        onNotifVersionChange={() => setNotifVersion((v) => v + 1)}
      />

      {/* List Selection Modal */}
      <ListSelection
        showListSelection={showListSelection}
        setShowListSelection={setShowListSelection}
        selectedList={selectedList}
        setSelectedList={setSelectedList}
        lists={lists}
        onNewListPress={() => setShowNewListModal(true)}
        notifVersion={notifVersion}
      />
      {/* Edit Options Modal */}
      <EditOptionsModal
        visible={showEditOptions}
        onClose={() => setShowEditOptions(false)}
        onConfirm={handleEditConfirm}
        onNewListPress={(action) => {
          setPendingEditAction(action);
          setPendingItemForNewList(
            items.filter((item) => selectedIds.has(item.id)),
          );
          setNewListContext("main");
          setShowNewListModal(true);
        }}
        availableLists={lists.filter((l) => l.id !== currentListId)}
      />
      <NewListNameModal
        visible={showNewListModal}
        onClose={() => {
          setShowNewListModal(false);
          setNewListName("");
        }}
        onConfirm={handleNewListCreate}
        value={newListName}
        onChangeText={setNewListName}
      />
      {/* New List Progress Modal */}
      <Modal
        visible={showNewListProgressModal}
        transparent
        animationType="fade"
        statusBarTranslucent
      >
        <Pressable
          style={[componentStyles.modalOverlay, { justifyContent: "center" }]}
          onPress={() => {}}
        >
          <View
            style={{
              backgroundColor: "#f5f5f5",
              marginHorizontal: 16,
              borderRadius: 16,
              padding: 24,
              shadowColor: "#1a1a1a",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.12,
              shadowRadius: 12,
              elevation: 8,
            }}
          >
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: "#1a1a1a",
                marginTop: 8,
                marginBottom: 32,
                textAlign: "center",
              }}
            >
              Creating and adding to {newListName || "new list"}...
            </Text>

            {/* Progress Bar */}
            <View
              style={{
                width: "100%",
                height: 6,
                backgroundColor: "#e0e0e0",
                borderRadius: 3,
                marginBottom: 12,
                overflow: "hidden",
              }}
            >
              <View
                style={{
                  width: `${newListProgress}%`,
                  height: "100%",
                  backgroundColor: "#00AFFF",
                  borderRadius: 3,
                }}
              />
            </View>

            {/* Progress Text */}
            <Text
              style={{
                fontSize: 12,
                color: "#7B7C81",
                textAlign: "center",
                marginBottom: 16,
              }}
            >
              {Math.round(newListProgress)}%
            </Text>

            {/* Cancel Button - ADD THIS */}
            <Pressable
              onPress={async () => {
                // Delete the newly created list
                const allLists = await storage.getLists();
                const newlyCreatedList = allLists.find(
                  (l) => l.name === createdListName,
                );

                if (newlyCreatedList) {
                  await storage.deleteList(newlyCreatedList.id);
                }

                // Close modal and reset
                setShowNewListProgressModal(false);
                setNewListProgress(0);
                setCreatedListName("");
              }}
              style={({ pressed }) => ({
                transform: pressed ? [{ scale: 0.96 }] : [],
              })}
            >
              <Text
                style={{
                  fontSize: 14,
                  color: "#535353",
                  textAlign: "center",
                }}
              >
                Cancel
              </Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>

      {showActionToast && (
        <View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            justifyContent: "center",
            alignItems: "center",
            pointerEvents: "none",
          }}
        >
          <View
            style={{
              backgroundColor: "#535353",
              borderRadius: 12,
              paddingVertical: 12,
              paddingHorizontal: 20,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.2,
              shadowRadius: 8,
              elevation: 8,
            }}
          >
            <Text style={{ fontSize: 14, color: "#fff", fontWeight: "500" }}>
              {actionToastMessage}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}

const POLICY_AREA_COLORS: Record<string, string> = {
  "Agriculture and Food": "#7CB342",
  Animals: "#8D6E63",
  "Armed Forces and National Security": "#455A64",
  "Arts, Culture, Religion": "#AB47BC",
  "Civil Rights and Liberties, Minority Issues": "#E53935",
  Commerce: "#00ACC1",
  Congress: "#1565C0",
  "Crime and Law Enforcement": "#424242",
  "Economics and Public Finance": "#4CAF82",
  Education: "#F5A623",
  "Emergency Management": "#FF5722",
  Energy: "#E67E22",
  "Environmental Protection": "#43A047",
  Families: "#F06292",
  "Finance and Financial Sector": "#4CAF82",
  "Foreign Trade and International Finance": "#9B59B6",
  "Government Operations and Politics": "#6B7FD4",
  Health: "#E53935",
  "Housing and Community Development": "#FF8F00",
  Immigration: "#00897B",
  "International Affairs": "#1E88E5",
  "Labor and Employment": "#6D4C41",
  Law: "#546E7A",
  "Native Americans": "#BF360C",
  "Public Lands and Natural Resources": "#27AE60",
  "Science, Technology, Communications": "#0288D1",
  "Social Welfare": "#E91E8C",
  "Sports and Recreation": "#00BCD4",
  Taxation: "#F9A825",
  "Transportation and Public Works": "#5C6BC0",
  "Water Resources Development": "#0277BD",
};

const Card = React.memo(function Card({
  item,
  isEditMode,
  isSelected,
  isNew,
  onLongPress,
  onPress,
}: {
  item: ListItem;
  isEditMode: boolean;
  isSelected: boolean;
  isNew?: boolean;
  onLongPress: () => void;
  onPress: () => void;
}) {
  const router = useRouter();
  const [imageError, setImageError] = useState(false);
  const isOfficial = item.type === "official";

  const handlePress = () => {
    if (isEditMode) {
      onPress();
    } else if (isOfficial) {
      router.navigate(`/official/${item.id}`);
    } else {
      router.navigate(`/bill/${item.id}`);
    }
  };

  const safeFormatDate = (dateStr?: string | null): string => {
    if (!dateStr) return "";
    const [y, m, d] = dateStr.split("-").map(Number);
    if (!y || !m || !d) return "";
    return new Date(y, m - 1, d).toLocaleDateString("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "numeric",
    });
  };

  // Date formatter
  const formatDate = (dateString?: string) => safeFormatDate(dateString);

  return (
    <Pressable
      onPress={handlePress}
      onLongPress={onLongPress}
      delayLongPress={400}
      style={({ pressed }) => ({
        transform: [{ scale: pressed ? 0.96 : 1 }],
        borderRadius: 48,
      })}
    >
      <View
        style={[
          componentStyles.officialCard,
          {
            borderWidth: 2,
            borderColor: isNew ? "#96c8ff" : "transparent",
          },
        ]}
      >
        {/* Official avatar column */}
        {item.type === "bill" ? null : (
          <View
            style={{
              width: 64,
              height: 50,
              marginRight: 12,
              flexShrink: 0,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <View
              style={{
                width: 50,
                height: 50,
                borderRadius: 25,
                overflow: "hidden",
                backgroundColor: "#eee",
              }}
            >
              {(item.photoUrl && !imageError) || item.avatar ? (
                <Image
                  source={item.avatar || { uri: item.photoUrl }}
                  style={{ width: "100%", height: "120%" }}
                  resizeMode="cover"
                  onError={() => setImageError(true)}
                />
              ) : (
                <View
                  style={{
                    width: "100%",
                    height: "100%",
                    backgroundColor: "#BFBFBF",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{ color: "white", fontSize: 24, fontWeight: "bold" }}
                  >
                    {item.name?.charAt(0) || "?"}
                  </Text>
                </View>
              )}
            </View>
            {isEditMode && (
              <View
                style={{
                  position: "absolute",
                  top: 0,
                  left: 7,
                  width: 50,
                  height: 50,
                  borderRadius: 25,
                  backgroundColor: isSelected ? "#008CFF" : "rgba(0,0,0,0.15)",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {isSelected && <Check size={24} color="white" />}
              </View>
            )}
          </View>
        )}

        {isOfficial ? (
          <View style={{ flex: 1 }}>
            <Text style={componentStyles.name} numberOfLines={1}>
              {item.name?.includes(",")
                ? item.name
                    .split(",")
                    .reverse()
                    .map((s: string) => s.trim())
                    .join(" ")
                : item.name}
            </Text>
            <View style={[componentStyles.metaRow, { flexWrap: "nowrap" }]}>
              <Text style={[componentStyles.subtitle, { flexShrink: 0 }]}>
                {item.party}
              </Text>
              <Text style={[componentStyles.separator, { flexShrink: 0 }]}>
                ·
              </Text>
              <FitText
                style={componentStyles.subtitle}
                options={roleOptionsFromText(item.role ?? "")}
              />
              {item.update ? (
                <>
                  <Text style={componentStyles.separator}>·</Text>
                  <Text style={componentStyles.update}>{item.update}</Text>
                </>
              ) : null}
            </View>
          </View>
        ) : (
          <View style={{ flex: 1, flexDirection: "row", alignItems: "center" }}>
            {/* Left column: badge + icon */}
            <View
              style={{
                alignItems: "center",
                flexShrink: 0,
                width: 64,
                marginRight: 12,
              }}
            >
              <View
                style={{
                  backgroundColor:
                    POLICY_AREA_COLORS[(item as any).policyArea] ?? "#008CFF",
                  borderRadius: 6,
                  paddingHorizontal: 4,
                  paddingVertical: 4,
                  marginBottom: 6,
                  alignItems: "center",
                  width: "100%",
                }}
              >
                <Text
                  style={{ color: "#fff", fontSize: 12, fontWeight: "700" }}
                  numberOfLines={1}
                  // Long numbers like HR.10035 shrink slightly instead of cutting off
                  adjustsFontSizeToFit
                  minimumFontScale={0.8}
                >
                  {item.id?.replace(
                    /^([a-zA-Z]+)(\d+)$/,
                    (_, t, n) => `${abbrevBillType(t)}.${n}`,
                  ) ?? item.name}{" "}
                </Text>
              </View>
              <View style={{ width: 50, height: 50, borderRadius: 6 }}>
                <Image
                  source={
                    (item as any).policyArea
                      ? getBillIcon((item as any).policyArea)
                      : getBillIcon()
                  }
                  style={{ width: 50, height: 50, borderRadius: 6 }}
                  resizeMode="contain"
                />
                {isEditMode && (
                  <View
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: 50,
                      height: 50,
                      borderRadius: 25,
                      backgroundColor: isSelected
                        ? "#008CFF"
                        : "rgba(0,0,0,0.15)",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    {isSelected && <Check size={24} color="white" />}
                  </View>
                )}
              </View>
            </View>

            {/* Info */}
            <View
              style={{
                flex: 1,
                alignSelf: "stretch",
                justifyContent: "space-between",
              }}
            >
              {/* Date + policy area */}
              <View>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    flexWrap: "nowrap",
                    marginBottom: 4,
                  }}
                >
                  <Text
                    style={[componentStyles.subtitle, { flexShrink: 0 }]}
                    numberOfLines={1}
                  >
                    {formatDate(item.date)}
                  </Text>
                  {(item as any).policyArea && (
                    <>
                      <Text style={componentStyles.separator}>·</Text>
                      <Text
                        style={{
                          fontSize: 12,
                          color:
                            POLICY_AREA_COLORS[(item as any).policyArea] ??
                            "#008CFF",
                          fontWeight: "600",
                          flexShrink: 1,
                        }}
                        numberOfLines={1}
                      >
                        {(item as any).policyArea}
                      </Text>
                    </>
                  )}
                </View>
                {/* Descriptive title only — strip the HR.123 prefix */}
                <Text
                  style={componentStyles.name}
                  numberOfLines={billTitleLines()}
                >
                  {item.name?.includes(" - ")
                    ? item.name.split(" - ").slice(1).join(" - ")
                    : item.name}
                </Text>
              </View>

              {/* Latest action pinned to bottom */}
              <Text style={componentStyles.subtitle} numberOfLines={1}>
                {typeof item.latestAction === "string"
                  ? item.latestAction
                  : ((item.latestAction as any)?.text ?? "")}
              </Text>
            </View>
          </View>
        )}
      </View>
    </Pressable>
  );
});

type HomeArticle = {
  topicId: string;
  topicIcon: any;
  subtopic: (typeof educationTopics)[number]["subtopics"][number];
};

// The topic with its own slide above "Today's Article". Like that slide, it
// moves to the topic's next article every 12 hours.
const FEATURED_TOPIC_ID = "midterms-2026";
const FEATURED_TOPIC = educationTopics.find((t) => t.id === FEATURED_TOPIC_ID);

const articleSlot = () => Math.floor(Date.now() / (12 * 60 * 60 * 1000));

const featuredArticle = (): HomeArticle | undefined => {
  if (!FEATURED_TOPIC?.subtopics.length) return undefined;
  const subtopics = FEATURED_TOPIC.subtopics;
  return {
    topicId: FEATURED_TOPIC.id,
    topicIcon: FEATURED_TOPIC.icon,
    subtopic: subtopics[articleSlot() % subtopics.length],
  };
};

// "Bills of the week" and "(Nov 2 – Nov 8)", from the featured bills' dates.
// The dates go on a second line when they don't fit beside it.
const billsHeading = (featured: any): { title: string; detail?: string } => {
  if (!featured?.weekOf) return { title: "Bills of the week" };
  const parseDate = (str: string) => {
    const [y, m, d] = str.split("-").map(Number);
    return new Date(y, m - 1, d);
  };
  const fmt = (d: Date) =>
    d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  const start = parseDate(featured.weekOf);
  const end = featured.weekEnd ? parseDate(featured.weekEnd) : null;
  return {
    title: "Bills of the week",
    detail: `(${fmt(start)}${end ? ` – ${fmt(end)}` : ""})`,
  };
};

// The article shown under "Today's Article", changing every 12 hours
const todaysArticle = (): HomeArticle => {
  const allSubtopics: HomeArticle[] = educationTopics
    .filter(
      (t) => t.id !== "elections-voting" && t.id !== "us-history-foundations",
    )
    .flatMap((t) =>
      t.subtopics.map((s) => ({
        topicId: t.id,
        topicIcon: t.icon,
        subtopic: s,
      })),
    )
    // Has its own slide, so it shouldn't come up in the rotation too
    .filter((a) => a.topicId !== FEATURED_TOPIC_ID);
  return allSubtopics[articleSlot() % allSubtopics.length];
};

type CardSize = {
  minHeight: number;
  onLayout: (event: LayoutChangeEvent) => void;
};

const CAROUSEL_MS = 6000;
const DOTS_WIDTH = 56;
const CAROUSEL_TITLE = {
  fontSize: 14,
  lineHeight: 18,
  fontWeight: "500" as const,
  color: "#1a1a1a",
};

// The cards at the top of the home page, one at a time, with the position dots
// across from the title. Every card matches the tallest. Below it, a slide has
// its description, or a gray line in the same space, centered, when it has none.
function HomeCarousel({
  showArticles,
  featured,
}: {
  showArticles: boolean;
  featured?: any;
}) {
  const router = useRouter();
  const { width: screenWidth, fontScale } = useWindowDimensions();
  // The page has side padding, so a slide is narrower than the screen
  const [width, setWidth] = useState(screenWidth - 32);
  const { activeTab } = useTabBar();
  const scrollRef = useRef<ScrollView>(null);
  const [index, setIndex] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [focused, setFocused] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [cardHeight, setCardHeight] = useState(0);
  // The slide whose description is opened past four lines
  const [expandedKey, setExpandedKey] = useState<string | null>(null);
  // On small screens or with large text, a title may not fit beside the
  // dots. First the dates move to a second line, on every slide so the cards
  // stay level, then the dots go on their own line below the titles.
  const [detailBelow, setDetailBelow] = useState(false);
  const [dotsBelow, setDotsBelow] = useState(false);
  const [titleHeight, setTitleHeight] = useState(18);
  useEffect(() => {
    setDetailBelow(false);
    setDotsBelow(false);
  }, [width, fontScale]);

  const slides = useMemo(() => {
    const list: {
      key: string;
      title: string;
      // Shown after the title, or on a line of its own when they don't fit
      detail?: string;
      card: (size: CardSize) => React.ReactNode;
      description?: string;
    }[] = [];
    if (showArticles) {
      const featuredNow = featuredArticle();
      if (featuredNow) {
        list.push({
          key: "featured-article",
          title: FEATURED_TOPIC!.title,
          card: (size) => <ArticleCard article={featuredNow} size={size} />,
        });
      }
      list.push({
        key: "article",
        title: "Today's Article",
        card: (size) => <ArticleCard article={todaysArticle()} size={size} />,
      });
    }
    for (const bill of featured?.bills ?? []) {
      list.push({
        key: bill.billId,
        ...billsHeading(featured),
        card: (size) => (
          <FeaturedBillCard bill={bill} router={router} size={size} />
        ),
        description: bill.note,
      });
    }
    // Last, an invitation to the newsletter and to follow Unum
    if (showArticles) {
      list.push({
        key: "newsletter",
        title: "Newsletter",
        card: (size) => <NewsletterCard size={size} />,
      });
      list.push({
        key: "follow",
        title: "Follow us",
        card: (size) => <FollowCard size={size} />,
      });
    }
    return list;
  }, [showArticles, featured, router]);

  useFocusEffect(
    useCallback(() => {
      setFocused(true);
      return () => setFocused(false);
    }, []),
  );

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion);
  }, []);

  const cardSize: CardSize = {
    minHeight: cardHeight,
    onLayout: (event) => {
      const { height } = event.nativeEvent.layout;
      setCardHeight((tallest) => Math.max(tallest, height));
    },
  };

  const count = slides.length;
  const current = count ? Math.min(index, count - 1) : 0;

  // The slides wrap around: a copy of the last sits before the first, and a
  // copy of the first after the last. Landing on a copy jumps, without
  // animating, to the slide it copies.
  const loops = count > 1;
  const pages = loops ? [slides[count - 1], ...slides, slides[0]] : slides;
  const lead = loops ? 1 : 0;
  const jumpTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (jumpTimer.current) clearTimeout(jumpTimer.current);
    },
    [],
  );
  const showPage = (page: number, animated: boolean) =>
    scrollRef.current?.scrollTo({ x: page * width, animated });
  const onPageSettled = (page: number) => {
    if (!loops) return setIndex(page);
    if (page <= 0) {
      setIndex(count - 1);
      showPage(count, false);
    } else if (page >= count + 1) {
      setIndex(0);
      showPage(1, false);
    } else {
      setIndex(page - 1);
    }
  };

  // Stops while off screen or being swiped, and for people who asked for less
  // motion, who can still swipe
  useEffect(() => {
    // Also stays put while someone reads an opened description
    if (
      count < 2 ||
      !focused ||
      activeTab !== 0 ||
      dragging ||
      reduceMotion ||
      expandedKey
    )
      return;
    const timer = setTimeout(() => {
      // From the last slide, on to the copy of the first, then quietly back
      // to the real one once the slide has finished
      showPage(current + 1 + lead, true);
      setIndex((current + 1) % count);
      if (current === count - 1) {
        jumpTimer.current = setTimeout(() => showPage(lead, false), 600);
      }
    }, CAROUSEL_MS);
    return () => clearTimeout(timer);
  }, [
    current,
    count,
    focused,
    activeTab,
    dragging,
    reduceMotion,
    width,
    expandedKey,
  ]);

  if (count === 0) return null;

  return (
    <View onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScrollBeginDrag={() => {
          if (jumpTimer.current) clearTimeout(jumpTimer.current);
          setDragging(true);
        }}
        onScrollEndDrag={() => setDragging(false)}
        onMomentumScrollEnd={(event) =>
          onPageSettled(Math.round(event.nativeEvent.contentOffset.x / width))
        }
        // Starts on the first real slide, and stays on the same slide when
        // the width or the slides change
        onContentSizeChange={() => showPage(current + lead, false)}
      >
        {pages.map((slide, page) => (
          <View
            key={
              loops && page === 0
                ? `${slide.key}-before`
                : loops && page === count + 1
                  ? `${slide.key}-after`
                  : slide.key
            }
            style={{ width }}
          >
            <View
              onLayout={(event) =>
                setTitleHeight(event.nativeEvent.layout.height)
              }
              style={{
                // Lines up with the list name in the header above
                marginLeft: componentStyles.header.marginLeft,
                marginRight: dotsBelow ? 16 : 16 + DOTS_WIDTH,
                // Room for the dots' own line
                marginBottom: dotsBelow ? 20 : 8,
                marginTop: 8,
              }}
            >
              <Text
                // Left free to wrap until checked, so a title too long for
                // its space shows up as more than one line
                numberOfLines={dotsBelow ? 1 : undefined}
                onTextLayout={(event) => {
                  if (dotsBelow || event.nativeEvent.lines.length < 2) return;
                  if (slide.detail && !detailBelow) setDetailBelow(true);
                  else if (count > 1) setDotsBelow(true);
                }}
                style={CAROUSEL_TITLE}
              >
                {slide.detail && !detailBelow
                  ? `${slide.title} ${slide.detail}`
                  : slide.title}
              </Text>
              {detailBelow && (
                // A blank line on slides without dates keeps the cards level
                <Text numberOfLines={1} style={CAROUSEL_TITLE}>
                  {slide.detail ?? " "}
                </Text>
              )}
            </View>
            {slide.card(cardSize)}
            <View style={{ flex: 1, minHeight: 24, justifyContent: "center" }}>
              {slide.description ? (
                <SlideDescription
                  text={slide.description}
                  expanded={expandedKey === slide.key}
                  onToggle={() =>
                    setExpandedKey((k) => (k === slide.key ? null : slide.key))
                  }
                />
              ) : (
                <View style={{ height: 1, backgroundColor: "#e0e0e0" }} />
              )}
            </View>
          </View>
        ))}
      </ScrollView>
      {count > 1 && (
        <View
          pointerEvents="none"
          // The page's background color, so titles disappear behind the dots
          // as they slide past, all the way to the carousel's edge
          style={{
            position: "absolute",
            top: dotsBelow ? 8 + titleHeight + 4 : 8,
            right: 0,
            height: dotsBelow ? 8 : 18,
            paddingLeft: 8,
            paddingRight: 16,
            flexDirection: "row",
            alignItems: "center",
            gap: 6,
            backgroundColor: "#fafafa",
          }}
        >
          {slides.map((slide, i) => (
            <View
              key={slide.key}
              style={{
                width: i === current ? 16 : 6,
                height: 6,
                borderRadius: 3,
                backgroundColor: i === current ? "#008CFF" : "#e0e0e0",
              }}
            />
          ))}
        </View>
      )}
    </View>
  );
}

const DESCRIPTION_LINES = 4;
const DESCRIPTION_STYLE = {
  fontSize: 12,
  color: "#7B7C81",
  fontStyle: "italic" as const,
};

// A featured bill's note, cut at four lines with "See more" so the space
// under the other slides, which have none, stays modest. Opening it makes
// every slide that much taller, since they share one height.
function SlideDescription({
  text,
  expanded,
  onToggle,
}: {
  text: string;
  expanded: boolean;
  onToggle: () => void;
}) {
  // The note's lines at full length, measured out of sight
  const [lines, setLines] = useState<string[] | null>(null);
  const long = !!lines && lines.length > DESCRIPTION_LINES;

  // The first four lines, the last trimmed to leave room for "… See more"
  const shortened = useMemo(() => {
    if (!lines || !long) return text;
    const kept = lines.slice(0, DESCRIPTION_LINES);
    const last = kept[DESCRIPTION_LINES - 1].replace(/\s+$/, "");
    const room = Math.max(0, last.length - "… See more".length - 2);
    kept[DESCRIPTION_LINES - 1] = last.slice(0, room).replace(/\s+\S*$/, "");
    return kept.join("").replace(/\s+$/, "");
  }, [lines, long, text]);

  const link = { color: "#008CFF", fontStyle: "normal" as const };

  return (
    <View style={{ marginHorizontal: 16, marginVertical: 8 }}>
      {/* The whole note, laid out at the same width to count its lines.
          First, so it sits under the visible note, and it ignores touches. */}
      <View
        pointerEvents="none"
        style={{ position: "absolute", left: 0, right: 0, top: 0, opacity: 0 }}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        <Text
          style={DESCRIPTION_STYLE}
          onTextLayout={(e) => {
            const next = e.nativeEvent.lines.map((line) => line.text);
            setLines((prev) =>
              prev && prev.join("\n") === next.join("\n") ? prev : next,
            );
          }}
        >
          {text}
        </Text>
      </View>
      {/* A long note opens and closes with a tap anywhere on it */}
      {expanded || !long ? (
        <Text style={DESCRIPTION_STYLE} onPress={long ? onToggle : undefined}>
          {text}
          {long && <Text style={link}> See less</Text>}
        </Text>
      ) : (
        <Text
          style={DESCRIPTION_STYLE}
          numberOfLines={DESCRIPTION_LINES}
          onPress={onToggle}
          accessibilityRole="button"
          accessibilityHint="Shows the whole note"
        >
          {shortened}… <Text style={link}>See more</Text>
        </Text>
      )}
    </View>
  );
}

function FeaturedBillCard({
  bill,
  router,
  size,
}: {
  bill: any;
  router: any;
  size: CardSize;
}) {
  return (
    <Pressable
      onPress={() => router.navigate(`/bill/${bill.billId}`)}
      style={({ pressed }) => ({
        transform: [{ scale: pressed ? 0.98 : 1 }],
      })}
    >
      <View
        style={[
          componentStyles.officialCard,
          {
            backgroundColor: "#E8F4FF",
            borderWidth: 1,
            borderColor: "#008CFF33",
            shadowOpacity: 0,
            elevation: 0,
          },
          { marginBottom: 0, minHeight: size.minHeight },
        ]}
        onLayout={size.onLayout}
      >
        {/* Left column: badge + icon */}
        <View
          style={{
            alignItems: "center",
            flexShrink: 0,
            width: 64,
            marginRight: 12,
          }}
        >
          <View
            style={{
              backgroundColor: POLICY_AREA_COLORS[bill.policyArea] ?? "#008CFF",
              borderRadius: 6,
              paddingHorizontal: 4,
              paddingVertical: 4,
              marginBottom: 6,
              alignItems: "center",
              width: "100%",
            }}
          >
            <Text
              style={{
                color: "#fff",
                fontSize: 12,
                fontWeight: "700",
              }}
              numberOfLines={1}
              // Long numbers like HR.10035 shrink slightly instead of cutting off
              adjustsFontSizeToFit
              minimumFontScale={0.8}
            >
              {`${abbrevBillType(bill.type)}.${bill.number}`}
            </Text>
          </View>
          <Image
            source={
              bill.policyArea ? getBillIcon(bill.policyArea) : getBillIcon()
            }
            style={{ width: 50, height: 50, borderRadius: 6 }}
            resizeMode="contain"
          />
        </View>

        {/* Right column: info */}
        <View
          style={{
            flex: 1,
            alignSelf: "stretch",
            justifyContent: "space-between",
          }}
        >
          <View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                flexWrap: "nowrap",
                marginBottom: 4,
              }}
            >
              {bill.latestActionDate && (
                <Text
                  style={[componentStyles.subtitle, { flexShrink: 0 }]}
                  numberOfLines={1}
                >
                  {new Date(
                    bill.latestActionDate + "T12:00:00",
                  ).toLocaleDateString("en-US", {
                    month: "2-digit",
                    day: "2-digit",
                    year: "numeric",
                  })}
                </Text>
              )}
              {bill.policyArea && (
                <>
                  <Text style={componentStyles.separator}>·</Text>
                  <Text
                    style={{
                      fontSize: 12,
                      color: POLICY_AREA_COLORS[bill.policyArea] ?? "#008CFF",
                      fontWeight: "600",
                      flexShrink: 1,
                    }}
                    numberOfLines={1}
                  >
                    {bill.policyArea}
                  </Text>
                </>
              )}
            </View>
            <Text style={componentStyles.name} numberOfLines={billTitleLines()}>
              {bill.title}
            </Text>
          </View>
          {bill.latestAction && (
            <Text style={componentStyles.subtitle} numberOfLines={1}>
              {bill.latestAction}
            </Text>
          )}
        </View>
      </View>
    </Pressable>
  );
}

// The look the carousel's article cards share: light blue, an image on the
// left, text on the right
const PROMO_CARD = [
  componentStyles.officialCard,
  {
    backgroundColor: "#E8F4FF",
    borderWidth: 1,
    borderColor: "#008CFF33",
    shadowOpacity: 0,
    elevation: 0,
    marginBottom: 0,
  },
];
const PROMO_SIDE = {
  width: 64,
  height: 50,
  marginRight: 12,
  flexShrink: 0,
  alignItems: "center" as const,
  justifyContent: "center" as const,
};
const PROMO_TITLE = {
  fontSize: 15,
  fontWeight: "600" as const,
  color: "#1a1a1a",
  marginBottom: 4,
};

// Opens the newsletter's subscribe form on the website
function NewsletterCard({ size }: { size: CardSize }) {
  return (
    <Pressable
      onPress={() => Linking.openURL(NEWSLETTER_SUBSCRIBE_URL)}
      accessibilityRole="link"
      accessibilityLabel="Subscribe to Congress Weekly, our free newsletter"
      style={({ pressed }) => ({ transform: [{ scale: pressed ? 0.98 : 1 }] })}
    >
      <View
        style={[PROMO_CARD, { minHeight: size.minHeight }]}
        onLayout={size.onLayout}
      >
        <View style={PROMO_SIDE}>
          <View
            style={{
              width: 50,
              height: 50,
              borderRadius: 25,
              backgroundColor: "#008CFF",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Newspaper size={26} color="#fff" />
          </View>
        </View>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={PROMO_TITLE} numberOfLines={2}>
            Free newsletter, every Monday
          </Text>
          <Text
            style={{ fontSize: 13, color: "#535353", lineHeight: 18 }}
            numberOfLines={2}
          >
            Congress Weekly: what Congress did last week, in plain English.
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

// Each icon opens that account, in its own app when it's installed; the rest
// of the card opens Tips & Resources, which lists every account
const FOLLOW_ON_CARD = [
  "TikTok",
  "YouTube",
  "Instagram",
  "X",
  "Threads",
  "Bluesky",
  "LinkedIn",
];
// The least space between icons; any more width spreads them further apart
const FOLLOW_MIN_GAP = 10;
// Space before the first icon and after the last
const FOLLOW_INSET = 12;
function FollowCard({ size }: { size: CardSize }) {
  const router = useRouter();
  // The title sits on top and the icons run across the card, inset a little
  // from its edges and evenly spaced, at 30px wherever they fit (as small as 18px on the
  // narrowest phones). A second row would make every slide taller, since
  // the carousel's cards share one height.
  const [rowWidth, setRowWidth] = useState(0);
  const count = FOLLOW_ON_CARD.length;
  const iconSize = rowWidth
    ? Math.max(
        18,
        Math.min(
          30,
          Math.floor(
            (rowWidth - FOLLOW_INSET * 2 - FOLLOW_MIN_GAP * (count - 1)) /
              count,
          ),
        ),
      )
    : 30;
  return (
    <Pressable
      onPress={() => router.push("/tips" as any)}
      accessibilityRole="button"
      accessibilityLabel="Follow Unum on social media"
      style={({ pressed }) => ({ transform: [{ scale: pressed ? 0.98 : 1 }] })}
    >
      <View
        style={[
          PROMO_CARD,
          {
            minHeight: size.minHeight,
            flexDirection: "column",
            alignItems: "stretch",
            justifyContent: "center",
            gap: 12,
          },
        ]}
        onLayout={size.onLayout}
      >
        {/* Indented like the icons, so it lines up with the first one */}
        <Text
          style={[
            PROMO_TITLE,
            { marginBottom: 0, paddingHorizontal: FOLLOW_INSET },
          ]}
          numberOfLines={1}
        >
          Follow our socials
        </Text>
        <View
          onLayout={(e) => setRowWidth(e.nativeEvent.layout.width)}
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            // Room before the first icon and after the last, so the row
            // doesn't run to the card's edges
            paddingHorizontal: FOLLOW_INSET,
          }}
        >
          {SOCIAL_LINKS.filter((s) => FOLLOW_ON_CARD.includes(s.label))
            .sort(
              (a, b) =>
                FOLLOW_ON_CARD.indexOf(a.label) -
                FOLLOW_ON_CARD.indexOf(b.label),
            )
            .map((s) => (
              <Pressable
                key={s.label}
                onPress={() => Linking.openURL(s.url)}
                hitSlop={6}
                accessibilityRole="link"
                accessibilityLabel={`Unum on ${s.label}`}
                style={({ pressed }) => ({
                  transform: [{ scale: pressed ? 0.85 : 1 }],
                })}
              >
                <Image
                  source={s.icon}
                  style={{ width: iconSize, height: iconSize }}
                  resizeMode="contain"
                />
              </Pressable>
            ))}
        </View>
      </View>
    </Pressable>
  );
}

function ArticleCard({
  article: current,
  title,
  size,
}: {
  article: HomeArticle;
  title?: string;
  size: CardSize;
}) {
  const router = useRouter();

  return (
    <Pressable
      onPress={() =>
        router.navigate(
          `/education_tab/${current.topicId}/${current.subtopic.id}` as any,
        )
      }
      style={({ pressed }) => ({
        transform: [{ scale: pressed ? 0.98 : 1 }],
      })}
    >
      <View
        style={[
          componentStyles.officialCard,
          {
            backgroundColor: "#E8F4FF",
            borderWidth: 1,
            borderColor: "#008CFF33",
            shadowOpacity: 0,
            elevation: 0,
          },
          { marginBottom: 0, minHeight: size.minHeight },
        ]}
        onLayout={size.onLayout}
      >
        <View
          style={{
            width: 64,
            height: 50,
            marginRight: 12,
            flexShrink: 0,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Image
            source={current.subtopic.icon ?? current.topicIcon}
            style={{ width: 50, height: 50 }}
            resizeMode="contain"
          />
        </View>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text
            style={{
              fontSize: 15,
              fontWeight: "600",
              color: "#1a1a1a",
              marginBottom: 4,
            }}
            numberOfLines={2}
          >
            {title ?? current.subtopic.title}
          </Text>
          <Text
            style={{ fontSize: 13, color: "#535353", lineHeight: 18 }}
            numberOfLines={2}
          >
            {current.subtopic.summary}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
